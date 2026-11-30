import type { Editor } from '@portabletext/editor'
import { type KeyboardEvent, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { normaliseRows, sameRows, setCell as setCellIn, type TableRow } from './tableGrid'

/** Typing in a cell is saved after this much idle time, or when the cell loses focus. */
export const IDLE_SAVE_MS = 1000

type DraftState = {
    /** The rows prop from the last render, to spot changes made outside this input. */
    seen: TableRow[]
    /** The rows the document holds, as far as this input knows (its own saves included). */
    base: TableRow[]
    /** What the input shows. Differs from `base` only while typing is unsaved. */
    draft: TableRow[]
    pending: boolean
}

type Options = {
    rows: unknown
    /** The blog body's Portable Text editor, or null when the input is not inside one. */
    editor: Editor | null
    /** `_key` of this table's block in the blog body. */
    blockKey: string | undefined
    readOnly?: boolean
    /** Used only when no editor is available: the plugin's original direct save. */
    onFallbackSave: (rows: TableRow[]) => void
    onFallbackDelete: () => void
}

const editorHasBlock = (editor: Editor, key: string) => editor.getSnapshot().context.value.some((block) => block._key === key)

/** Ctrl/Cmd+Z, Ctrl/Cmd+Shift+Z and Ctrl+Y, matched by physical key so non-Latin layouts work too. */
const historyAction = (event: KeyboardEvent) => {
    if (event.altKey || !(event.ctrlKey || event.metaKey)) return null
    if ((event.nativeEvent as { isComposing?: boolean } | undefined)?.isComposing) return null
    const key = event.key?.toLowerCase()
    const isZ = key === 'z' || event.code === 'KeyZ'
    const isY = key === 'y' || event.code === 'KeyY'
    if (isZ) return event.shiftKey ? 'history.redo' : 'history.undo'
    if (isY && !event.shiftKey) return 'history.redo'
    return null
}

/**
 * Holds the table being edited and saves it through the blog body's editor,
 * so every save is one step in the editor's undo history. Before this, the
 * table plugin saved straight to the document, the editor never recorded
 * those edits, and one Ctrl+Z removed the whole table.
 */
export function useTableDraft({ rows, editor, blockKey, readOnly, onFallbackSave, onFallbackDelete }: Options) {
    // Stored rows can be malformed (missing cells, non-string cells); fix that
    // once per new value so the identity check below stays stable.
    const docRows = useMemo(() => normaliseRows(rows), [rows])
    const [state, setState] = useState<DraftState>(() => ({ seen: docRows, base: docRows, draft: docRows, pending: false }))

    // Adopt changes made outside this input (undo, redo, another editor), but
    // keep unsaved typing rather than overwrite it mid-word.
    let current = state
    if (docRows !== state.seen) {
        const outside = !sameRows(docRows, state.base)
        current = {
            seen: docRows,
            base: outside ? docRows : state.base,
            draft: outside && !state.pending ? docRows : state.draft,
            pending: state.pending,
        }
        setState(current)
    }

    // Event handlers read the latest state from here, so a save or undo in the
    // same moment as a keystroke never acts on a stale copy.
    const live = useRef(current)
    useLayoutEffect(() => {
        live.current = current
    })
    const update = useCallback((next: DraftState) => {
        live.current = next
        setState(next)
    }, [])

    /** The editor, when this table's block is in it. */
    const target = useCallback(() => (editor && blockKey && editorHasBlock(editor, blockKey) ? editor : null), [editor, blockKey])

    const write = useCallback(
        (next: TableRow[]) => {
            const ed = target()
            if (ed && blockKey) ed.send({ type: 'block.set', at: [{ _key: blockKey }], props: { rows: next } })
            // With an editor but no block, the table was removed meanwhile: nothing to save into.
            else if (!editor) onFallbackSave(next)
        },
        [target, blockKey, editor, onFallbackSave],
    )

    /** Saves `next` now as one undo step. */
    const commit = useCallback(
        (next: TableRow[]) => {
            if (readOnly) return
            update({ ...live.current, base: next, draft: next, pending: false })
            write(next)
        },
        [readOnly, update, write],
    )

    const setCell = useCallback(
        (rowIndex: number, cellIndex: number, text: string) => {
            if (readOnly) return
            const s = live.current
            update({ ...s, draft: setCellIn(s.draft, rowIndex, cellIndex, text), pending: true })
        },
        [readOnly, update],
    )

    /** Saves unsaved typing, if any. */
    const flush = useCallback(() => {
        if (live.current.pending) commit(live.current.draft)
    }, [commit])

    /** Row and column changes save straight away, including any unsaved typing. */
    const change = useCallback((transform: (rows: TableRow[]) => TableRow[]) => commit(transform(live.current.draft)), [commit])

    const deleteTable = useCallback(() => {
        if (readOnly) return
        update({ ...live.current, pending: false })
        const ed = target()
        if (ed && blockKey) ed.send({ type: 'delete.block', at: [{ _key: blockKey }] })
        else if (!editor) onFallbackDelete()
    }, [readOnly, update, target, blockKey, editor, onFallbackDelete])

    /** Ctrl+Z / Ctrl+Y inside the pop-up step through the editor's history, not just the focused text box. */
    const onKeyDown = useCallback(
        (event: KeyboardEvent) => {
            if (readOnly) return
            const action = historyAction(event)
            const ed = action ? target() : null
            if (!action || !ed) return
            event.preventDefault()
            event.stopPropagation()
            if (live.current.pending) commit(live.current.draft)
            ed.send({ type: action })
        },
        [readOnly, target, commit],
    )

    // Save typing once the user has paused for a moment.
    useEffect(() => {
        if (!state.pending) return
        const timer = setTimeout(flush, IDLE_SAVE_MS)
        return () => clearTimeout(timer)
    }, [state.pending, state.draft, flush])

    // Closing the pop-up unmounts this input without a reliable blur, so save
    // whatever is still unsaved on the way out.
    const writeRef = useRef(write)
    useLayoutEffect(() => {
        writeRef.current = readOnly ? () => {} : write
    })
    useEffect(
        () => () => {
            if (live.current.pending) writeRef.current(live.current.draft)
        },
        [],
    )

    return { rows: current.draft, setCell, flush, change, deleteTable, onKeyDown }
}
