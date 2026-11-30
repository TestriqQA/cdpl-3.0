import type { Editor } from '@portabletext/editor'
import { AddIcon, LinkIcon, TrashIcon } from '@sanity/icons'
import { Box, Button, Card, Dialog, Flex, Stack, Text, TextInput } from '@sanity/ui'
import { type CSSProperties, type KeyboardEvent, type SyntheticEvent, useCallback, useId, useRef, useState } from 'react'
import { type ObjectInputProps, type Path, set, setIfMissing, unset } from 'sanity'
import { cellHasLink, cellPlainText, escapeCellText, formatCellLink, linkAt, parseCell } from '@/lib/table-cell-links'
import { CellLinkDialog, type CellLinkDraft } from './CellLinkDialog'
import { EditorBridge } from './EditorBridge'
import { columnCount, createTable, deleteColumn, deleteRow, insertColumn, insertRow, setCell, type TableRow } from './tableGrid'
import { useTableDraft } from './useTableDraft'

type TableValue = {
    _type?: string
    _key?: string
    rows?: TableRow[]
}

// Rows are tracked by key and columns by count, so inserting or deleting never retargets a selection.
type CellSelection = { rowKey: string; col: number; columns: number; start: number; end: number }
type LinkTarget = { rowKey: string; col: number; start: number; end: number; original: string }

const lastKey = (path: Path) => {
    const segment = path.at(-1)
    return segment && typeof segment === 'object' && '_key' in segment ? segment._key : undefined
}

// Half the table's border-spacing, so a + sits exactly on the gap between two rows or columns.
const GAP = 2

const BOUNDARY: Record<'top' | 'bottom' | 'left' | 'right', CSSProperties> = {
    top: { top: -GAP, left: '50%' },
    bottom: { top: `calc(100% + ${GAP}px)`, left: '50%' },
    left: { left: -GAP, top: '50%' },
    right: { left: `calc(100% + ${GAP}px)`, top: '50%' },
}

type ButtonProps = { label: string; disabled?: boolean; onClick: () => void }

function InsertButton({ label, disabled, onClick, at, visible }: ButtonProps & { at: keyof typeof BOUNDARY; visible: boolean }) {
    const [focused, setFocused] = useState(false)
    const shown = (visible || focused) && !disabled
    return (
        <div
            style={{
                position: 'absolute',
                transform: 'translate(-50%, -50%)',
                zIndex: 1,
                lineHeight: 0,
                opacity: shown ? 1 : 0,
                pointerEvents: shown ? 'auto' : 'none',
                transition: 'opacity 120ms',
                ...BOUNDARY[at],
            }}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
        >
            <Button
                icon={AddIcon}
                mode="ghost"
                tone="primary"
                radius="full"
                padding={1}
                fontSize={0}
                disabled={disabled}
                title={label}
                aria-label={label}
                onClick={onClick}
            />
        </div>
    )
}

function DeleteButton({ label, disabled, onClick }: ButtonProps) {
    return (
        <Button icon={TrashIcon} mode="bleed" tone="critical" padding={2} fontSize={1} disabled={disabled} title={label} aria-label={label} onClick={onClick} />
    )
}

const NO_HOVER = { row: null, col: null }

const rowInsertLabel = (index: number, count: number) =>
    index === 0 ? 'Insert row above row 1' : index === count ? `Insert row below row ${count}` : `Insert row between rows ${index} and ${index + 1}`

const columnInsertLabel = (index: number, count: number) =>
    index === 0
        ? 'Insert column left of column 1'
        : index === count
          ? `Insert column right of column ${count}`
          : `Insert column between columns ${index} and ${index + 1}`

function CellPreview({ cell }: { cell: string }) {
    return (
        <Box paddingX={1} paddingTop={1}>
            <Text size={0} muted>
                {parseCell(cell).map((part, i) =>
                    part.type === 'link' ? (
                        <span key={i} title={part.href} style={{ color: 'var(--card-link-color)', textDecoration: 'underline' }}>
                            {part.text}
                        </span>
                    ) : (
                        part.text
                    ),
                )}
            </Text>
        </Box>
    )
}

// Replaces the @sanity/table input in the blog body; edits go through the body editor (see useTableDraft).
export function BlogTableInput(props: ObjectInputProps<TableValue>) {
    const { value, onChange, readOnly, path, schemaType } = props
    const [editor, setEditor] = useState<Editor | null>(null)
    const [confirmDelete, setConfirmDelete] = useState(false)
    const [selection, setSelection] = useState<CellSelection | null>(null)
    const [linkDraft, setLinkDraft] = useState<(CellLinkDraft & LinkTarget) | null>(null)
    const [hover, setHover] = useState<{ row: number | null; col: number | null }>(NO_HOVER)
    const gridRef = useRef<HTMLDivElement>(null)
    const id = useId()

    const onFallbackSave = useCallback(
        (rows: TableRow[]) => onChange([setIfMissing({ _type: schemaType.name }), set(rows, ['rows'])]),
        [onChange, schemaType.name],
    )
    const onFallbackDelete = useCallback(() => onChange(unset()), [onChange])

    const table = useTableDraft({ rows: value?.rows, editor, blockKey: lastKey(path), readOnly, onFallbackSave, onFallbackDelete })
    const { rows, change } = table
    const columns = columnCount(rows)

    const track = (rowKey: string, col: number) => (event: SyntheticEvent<HTMLInputElement>) => {
        const input = event.currentTarget
        const end = input.value.length
        setSelection({ rowKey, col, columns, start: input.selectionStart ?? end, end: input.selectionEnd ?? end })
    }

    const selected = (() => {
        if (!selection || selection.columns !== columns) return null
        const cell = rows.find((row) => row._key === selection.rowKey)?.cells[selection.col]
        return cell === undefined ? null : { ...selection, cell }
    })()

    const openLink = () => {
        if (readOnly || !selected) return
        table.flush()
        const { rowKey, col, cell } = selected
        const at = (start: number, end: number) => ({ rowKey, col, start, end, original: cell.slice(start, end) })
        let start = Math.min(selected.start, cell.length)
        let end = Math.min(selected.end, cell.length)
        const existing = linkAt(cell, start)
        if (existing && end <= existing.end) {
            setLinkDraft({ ...at(existing.start, existing.end), text: existing.text, href: existing.href, editing: true })
            return
        }
        // Widen a selection that cuts into a link so its syntax is never split.
        for (const part of parseCell(cell)) {
            if (part.type === 'link' && part.start < end && part.end > start) {
                start = Math.min(start, part.start)
                end = Math.max(end, part.end)
            }
        }
        setLinkDraft({ ...at(start, end), text: cellPlainText(cell.slice(start, end)), href: '', editing: false })
    }

    const replaceLink = (replacement: string) => {
        if (!linkDraft) return
        const { rowKey, col, start, end, original } = linkDraft
        change((all) => {
            const row = all.findIndex((r) => r._key === rowKey)
            const cell = all[row]?.cells[col]
            if (cell === undefined) return all
            // The cell may have changed while the dialog was open; find the original text again.
            const from = cell.slice(start, end) === original ? start : original ? cell.indexOf(original) : Math.min(start, cell.length)
            if (from < 0) return all
            return setCell(all, row, col, cell.slice(0, from) + replacement + cell.slice(from + original.length))
        })
        setLinkDraft(null)
    }

    // Undo/redo apply to the grid only, not to dialogs opened from it.
    const onKeyDown = (event: KeyboardEvent) => {
        if (gridRef.current?.contains(event.target as Node)) table.onKeyDown(event)
    }

    return (
        <Stack space={3} onKeyDown={onKeyDown}>
            <EditorBridge onEditor={setEditor} />

            {rows.length === 0 ? (
                <Flex>
                    <Button
                        icon={AddIcon}
                        text="Create table"
                        mode="ghost"
                        tone="primary"
                        fontSize={1}
                        padding={3}
                        disabled={readOnly}
                        onClick={() => change(() => createTable())}
                    />
                </Flex>
            ) : (
                <>
                    <Flex gap={2} wrap="wrap" align="center">
                        <Button
                            icon={LinkIcon}
                            text="Link"
                            mode="ghost"
                            fontSize={1}
                            padding={2}
                            disabled={readOnly || !selected}
                            title="Add or edit a link in the selected cell"
                            onMouseDown={(event) => event.preventDefault()}
                            onClick={openLink}
                        />
                        <Box flex={1} />
                        <Button
                            icon={TrashIcon}
                            text="Delete table"
                            mode="bleed"
                            tone="critical"
                            fontSize={1}
                            padding={2}
                            disabled={readOnly}
                            onClick={() => setConfirmDelete(true)}
                        />
                    </Flex>

                    <Box ref={gridRef} style={{ overflowX: 'auto', padding: '4px 12px 12px 0' }}>
                        <table
                            style={{ borderCollapse: 'separate', borderSpacing: GAP * 2, minWidth: '100%' }}
                            onMouseLeave={() => setHover(NO_HOVER)}
                        >
                            <tbody>
                                <tr>
                                    <td style={{ width: 24 }} />
                                    {columns === 0 && (
                                        <td style={{ position: 'relative', height: 32, minWidth: 120 }}>
                                            <InsertButton
                                                at="left"
                                                visible
                                                label="Insert column"
                                                disabled={readOnly}
                                                onClick={() => change((r) => insertColumn(r, 0))}
                                            />
                                        </td>
                                    )}
                                    {Array.from({ length: columns }, (_, c) => (
                                        <td key={c} style={{ position: 'relative', height: 32 }} onMouseEnter={() => setHover({ row: null, col: c })}>
                                            <InsertButton
                                                at="left"
                                                visible={hover.col === c || hover.col === c - 1}
                                                label={columnInsertLabel(c, columns)}
                                                disabled={readOnly}
                                                onClick={() => change((r) => insertColumn(r, c))}
                                            />
                                            {c === columns - 1 && (
                                                <InsertButton
                                                    at="right"
                                                    visible={hover.col === c}
                                                    label={columnInsertLabel(columns, columns)}
                                                    disabled={readOnly}
                                                    onClick={() => change((r) => insertColumn(r, columns))}
                                                />
                                            )}
                                            <Flex justify="center">
                                                <DeleteButton
                                                    label={`Delete column ${c + 1}`}
                                                    disabled={readOnly || columns <= 1}
                                                    onClick={() => change((r) => deleteColumn(r, c))}
                                                />
                                            </Flex>
                                        </td>
                                    ))}
                                    <td />
                                </tr>
                                {rows.map((row, r) => (
                                    <tr key={row._key}>
                                        <td style={{ position: 'relative', width: 24 }} onMouseEnter={() => setHover({ row: r, col: null })}>
                                            <InsertButton
                                                at="top"
                                                visible={hover.row === r || hover.row === r - 1}
                                                label={rowInsertLabel(r, rows.length)}
                                                disabled={readOnly}
                                                onClick={() => change((all) => insertRow(all, r))}
                                            />
                                            {r === rows.length - 1 && (
                                                <InsertButton
                                                    at="bottom"
                                                    visible={hover.row === r}
                                                    label={rowInsertLabel(rows.length, rows.length)}
                                                    disabled={readOnly}
                                                    onClick={() => change((all) => insertRow(all, rows.length))}
                                                />
                                            )}
                                        </td>
                                        {Array.from({ length: columns }, (_, c) => {
                                            const cell = row.cells[c] ?? ''
                                            return (
                                                <td key={c} style={{ minWidth: 120, verticalAlign: 'top' }} onMouseEnter={() => setHover({ row: r, col: c })}>
                                                    <TextInput
                                                        fontSize={1}
                                                        padding={3}
                                                        weight={r === 0 ? 'semibold' : undefined}
                                                        value={cell}
                                                        readOnly={readOnly}
                                                        aria-label={`Row ${r + 1}, column ${c + 1}`}
                                                        onChange={(event) => table.setCell(r, c, event.currentTarget.value)}
                                                        onFocus={track(row._key, c)}
                                                        onSelect={track(row._key, c)}
                                                        onBlur={table.flush}
                                                    />
                                                    {cellHasLink(cell) && <CellPreview cell={cell} />}
                                                </td>
                                            )
                                        })}
                                        <td style={{ width: 1, verticalAlign: 'top', paddingTop: 2 }} onMouseEnter={() => setHover({ row: r, col: null })}>
                                            <DeleteButton
                                                label={`Delete row ${r + 1}`}
                                                disabled={readOnly || rows.length <= 1}
                                                onClick={() => change((all) => deleteRow(all, r))}
                                            />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </Box>

                    <Text size={1} muted>
                        The first row is the table header. Use + between rows or columns to insert one there. Select text in a cell and press Link to link it. Ctrl+Z and Ctrl+Y undo
                        and redo table edits.
                    </Text>
                </>
            )}

            {linkDraft && (
                <CellLinkDialog
                    initial={linkDraft}
                    onSave={(text, href) => replaceLink(formatCellLink(text, href))}
                    onRemove={() => replaceLink(escapeCellText(linkDraft.text))}
                    onClose={() => setLinkDraft(null)}
                />
            )}

            {confirmDelete && (
                <Dialog header="Delete table" id={`${id}-delete`} onClose={() => setConfirmDelete(false)} zOffset={1000}>
                    <Card padding={4}>
                        <Stack space={4}>
                            <Text>Delete this table from the post? Ctrl+Z in the post body brings it back.</Text>
                            <Flex gap={2} justify="flex-end">
                                <Button text="Cancel" mode="ghost" onClick={() => setConfirmDelete(false)} />
                                <Button
                                    text="Delete"
                                    tone="critical"
                                    onClick={() => {
                                        setConfirmDelete(false)
                                        table.deleteTable()
                                    }}
                                />
                            </Flex>
                        </Stack>
                    </Card>
                </Dialog>
            )}
        </Stack>
    )
}
