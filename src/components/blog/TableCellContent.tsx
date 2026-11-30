import { parseCell } from '@/lib/table-cell-links'
import { BlogLink } from './BlogLink'

/** A blog table cell: plain text, with any `[label](url)` links rendered as links. */
export function TableCellContent({ cell }: { cell: unknown }) {
    return (
        <>
            {parseCell(cell).map((part, i) =>
                part.type === 'link' ? (
                    <BlogLink key={i} href={part.href}>
                        {part.text}
                    </BlogLink>
                ) : (
                    part.text
                ),
            )}
        </>
    )
}
