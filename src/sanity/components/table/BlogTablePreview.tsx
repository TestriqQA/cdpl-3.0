import { TablePreview } from '@sanity/table'
import type { ComponentProps } from 'react'
import { cellPlainText } from '@/lib/table-cell-links'

type Props = ComponentProps<typeof TablePreview>

export function BlogTablePreview(props: Props) {
    const rows = Array.isArray(props.rows)
        ? props.rows.map((row) => ({ ...row, cells: (Array.isArray(row?.cells) ? row.cells : []).map(cellPlainText) }))
        : props.rows
    return <TablePreview {...props} rows={rows} />
}
