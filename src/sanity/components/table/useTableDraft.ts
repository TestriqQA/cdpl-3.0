import type { Editor } from '@portabletext/editor'
import { type KeyboardEvent, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { normaliseRows, sameRows, setCell as setCellIn, type TableRow } from './tableGrid'

export const IDLE_SAVE_MS = 1000

type DraftState = {
    seen: TableRow[]
    base: TableRow[]
    draft: TableRow[]
    pending: boolean
}

type Options = {
    rows: unknown
    editor: Editor | null
    blockKey: string | undefined
    readOnly?: boolean
    onFallbackSave: (rows: TableRow[]) => void
    onFallbackDelete: () => void
}

const editorHasBlock = (editor: Editor, key: string) => editor.getSnapshot().context.value.some((block) => block._key === key)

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

// Saves through the body editor so each table edit is one step in its undo history.
export function useTableDraft({ rows, editor, blockKey, readOnly, onFallbackSave, onFallbackDelete }: Options) {
    const docRows = useMemo(() => normaliseRows(rows), [rows])
    const [state, setState] = useState<DraftState>(() => ({ seen: docRows, base: docRows, draft: docRows, pending: false }))

    // Adopt outside changes (undo, redo, collaborators) unless typing is unsaved.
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

    const live = useRef(current)
    useLayoutEffect(() => {
        live.current = current
    })
    const update = useCallback((next: DraftState) => {
        live.current = next
        setState(next)
    }, [])

    const target = useCallback(() => (editor && blockKey && editorHasBlock(editor, blockKey) ? editor : null), [editor, blockKey])

    const write = useCallback(
        (next: TableRow[]) => {
            const ed = target()
            if (ed && blockKey) ed.send({ type: 'block.set', at: [{ _key: blockKey }], props: { rows: next } })
            else if (!editor) onFallbackSave(next)
        },
        [target, blockKey, editor, onFallbackSave],
    )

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

    const flush = useCallback(() => {
        if (live.current.pending) commit(live.current.draft)
    }, [commit])

    const change = useCallback((transform: (rows: TableRow[]) => TableRow[]) => commit(transform(live.current.draft)), [commit])

    const deleteTable = useCallback(() => {
        if (readOnly) return
        update({ ...live.current, pending: false })
        const ed = target()
        if (ed && blockKey) ed.send({ type: 'delete.block', at: [{ _key: blockKey }] })
        else if (!editor) onFallbackDelete()
    }, [readOnly, update, target, blockKey, editor, onFallbackDelete])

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

    useEffect(() => {
        if (!state.pending) return
        const timer = setTimeout(flush, IDLE_SAVE_MS)
        return () => clearTimeout(timer)
    }, [state.pending, state.draft, flush])

    const writeRef = useRef(write)
    useLayoutEffect(() => {
        writeRef.current = readOnly ? () => {} : write
    })
    // Closing the pop-up unmounts the input without a reliable blur.
    useEffect(
        () => () => {
            if (live.current.pending) writeRef.current(live.current.draft)
        },
        [],
    )

    return { rows: current.draft, setCell, flush, change, deleteTable, onKeyDown }
}
