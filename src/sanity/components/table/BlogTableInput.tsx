import type { Editor } from '@portabletext/editor'
import { AddIcon, EllipsisVerticalIcon, TrashIcon } from '@sanity/icons'
import { Box, Button, Card, Dialog, Flex, Menu, MenuButton, MenuDivider, MenuItem, Stack, Text, TextInput } from '@sanity/ui'
import { useCallback, useId, useState } from 'react'
import { type ObjectInputProps, type Path, set, setIfMissing, unset } from 'sanity'
import { EditorBridge } from './EditorBridge'
import {
    columnCount,
    createTable,
    deleteColumn,
    deleteRow,
    insertColumn,
    insertRow,
    type TableRow,
} from './tableGrid'
import { useTableDraft } from './useTableDraft'

type TableValue = {
    _type?: string
    _key?: string
    rows?: TableRow[]
}

const lastKey = (path: Path) => {
    const segment = path.at(-1)
    return segment && typeof segment === 'object' && '_key' in segment ? segment._key : undefined
}

/**
 * Replaces the @sanity/table plugin's input for tables in the blog body.
 * Same data shape; the difference is that edits are saved through the blog
 * body's editor, so Ctrl+Z / Ctrl+Y step back and forth one edit at a time
 * instead of removing the whole table. See useTableDraft.
 */
export function BlogTableInput(props: ObjectInputProps<TableValue>) {
    const { value, onChange, readOnly, path, schemaType } = props
    const [editor, setEditor] = useState<Editor | null>(null)
    const [confirmDelete, setConfirmDelete] = useState(false)
    const id = useId()

    const onFallbackSave = useCallback(
        (rows: TableRow[]) => onChange([setIfMissing({ _type: schemaType.name }), set(rows, ['rows'])]),
        [onChange, schemaType.name],
    )
    const onFallbackDelete = useCallback(() => onChange(unset()), [onChange])

    const table = useTableDraft({ rows: value?.rows, editor, blockKey: lastKey(path), readOnly, onFallbackSave, onFallbackDelete })
    const { rows, change } = table
    const columns = columnCount(rows)

    return (
        <Stack space={3} onKeyDown={table.onKeyDown}>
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
                            icon={AddIcon}
                            text="Row"
                            mode="ghost"
                            fontSize={1}
                            padding={2}
                            disabled={readOnly}
                            onClick={() => change((r) => insertRow(r, r.length))}
                        />
                        <Button
                            icon={AddIcon}
                            text="Column"
                            mode="ghost"
                            fontSize={1}
                            padding={2}
                            disabled={readOnly}
                            onClick={() => change((r) => insertColumn(r, columnCount(r)))}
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

                    <Box style={{ overflowX: 'auto' }}>
                        <table style={{ borderCollapse: 'separate', borderSpacing: 4, minWidth: '100%' }}>
                            <tbody>
                                <tr>
                                    {Array.from({ length: columns }, (_, c) => (
                                        <td key={c} style={{ textAlign: 'center' }}>
                                            <MenuButton
                                                id={`${id}-col-${c}`}
                                                button={
                                                    <Button
                                                        icon={EllipsisVerticalIcon}
                                                        mode="bleed"
                                                        padding={1}
                                                        fontSize={1}
                                                        disabled={readOnly}
                                                        aria-label={`Column ${c + 1} options`}
                                                    />
                                                }
                                                menu={
                                                    <Menu>
                                                        <MenuItem fontSize={1} text="Insert column left" onClick={() => change((r) => insertColumn(r, c))} />
                                                        <MenuItem fontSize={1} text="Insert column right" onClick={() => change((r) => insertColumn(r, c + 1))} />
                                                        <MenuDivider />
                                                        <MenuItem
                                                            fontSize={1}
                                                            tone="critical"
                                                            text="Delete column"
                                                            disabled={columns <= 1}
                                                            onClick={() => change((r) => deleteColumn(r, c))}
                                                        />
                                                    </Menu>
                                                }
                                                popover={{ portal: true, placement: 'bottom' }}
                                            />
                                        </td>
                                    ))}
                                    <td />
                                </tr>
                                {rows.map((row, r) => (
                                    <tr key={row._key}>
                                        {Array.from({ length: columns }, (_, c) => (
                                            <td key={c} style={{ minWidth: 120 }}>
                                                <TextInput
                                                    fontSize={1}
                                                    padding={3}
                                                    weight={r === 0 ? 'semibold' : undefined}
                                                    value={row.cells[c] ?? ''}
                                                    readOnly={readOnly}
                                                    aria-label={`Row ${r + 1}, column ${c + 1}`}
                                                    onChange={(event) => table.setCell(r, c, event.currentTarget.value)}
                                                    onBlur={table.flush}
                                                />
                                            </td>
                                        ))}
                                        <td style={{ width: 1 }}>
                                            <MenuButton
                                                id={`${id}-row-${row._key}`}
                                                button={
                                                    <Button
                                                        icon={EllipsisVerticalIcon}
                                                        mode="bleed"
                                                        padding={2}
                                                        fontSize={1}
                                                        disabled={readOnly}
                                                        aria-label={`Row ${r + 1} options`}
                                                    />
                                                }
                                                menu={
                                                    <Menu>
                                                        <MenuItem fontSize={1} text="Insert row above" onClick={() => change((all) => insertRow(all, r))} />
                                                        <MenuItem fontSize={1} text="Insert row below" onClick={() => change((all) => insertRow(all, r + 1))} />
                                                        <MenuDivider />
                                                        <MenuItem
                                                            fontSize={1}
                                                            tone="critical"
                                                            text="Delete row"
                                                            disabled={rows.length <= 1}
                                                            onClick={() => change((all) => deleteRow(all, r))}
                                                        />
                                                    </Menu>
                                                }
                                                popover={{ portal: true, placement: 'left' }}
                                            />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </Box>

                    <Text size={1} muted>
                        The first row is the table header. Ctrl+Z and Ctrl+Y undo and redo table edits.
                    </Text>
                </>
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
