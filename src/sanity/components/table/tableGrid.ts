import { randomKey } from '@portabletext/block-tools'

// Same stored shape as the @sanity/table plugin, so existing posts and the
// blog renderer (PortableTextRenderer) keep working unchanged.
export const TABLE_TYPE = 'table'
export const ROW_TYPE = 'tableRow'

export type TableRow = {
    _type: string
    _key: string
    cells: string[]
}

export const EMPTY_ROWS: TableRow[] = []

export const newKey = () => randomKey(12)

export const createRow = (cells: string[]): TableRow => ({ _type: ROW_TYPE, _key: newKey(), cells })

/**
 * Makes stored rows safe to edit: every row gets a key and a cells array of
 * strings. Returns the same array when nothing needed fixing, so callers can
 * compare by identity.
 */
export const normaliseRows = (rows: unknown): TableRow[] => {
    if (!Array.isArray(rows)) return EMPTY_ROWS
    let changed = false
    const next = rows.map((row) => {
        const r = (row ?? {}) as Partial<TableRow>
        const cells = Array.isArray(r.cells) ? r.cells : []
        const clean = cells.every((cell) => typeof cell === 'string') ? cells : cells.map((cell) => (cell == null ? '' : String(cell)))
        if (r === row && typeof r._key === 'string' && r._key && Array.isArray(r.cells) && clean === cells) return row as TableRow
        changed = true
        return { _type: r._type ?? ROW_TYPE, _key: typeof r._key === 'string' && r._key ? r._key : newKey(), cells: clean }
    })
    return changed ? next : (rows as TableRow[])
}

const cellsOf = (row: TableRow) => (Array.isArray(row.cells) ? row.cells : [])

export const columnCount = (rows: TableRow[]) => rows.reduce((max, row) => Math.max(max, cellsOf(row).length), 0)

export const createTable = (rowCount = 2, colCount = 2): TableRow[] =>
    Array.from({ length: rowCount }, () => createRow(Array(colCount).fill('')))

export const setCell = (rows: TableRow[], rowIndex: number, cellIndex: number, text: string): TableRow[] =>
    rows.map((row, r) => {
        if (r !== rowIndex) return row
        const cells = [...cellsOf(row)]
        while (cells.length <= cellIndex) cells.push('')
        cells[cellIndex] = text
        return { ...row, cells }
    })

export const insertRow = (rows: TableRow[], index: number): TableRow[] => {
    const next = [...rows]
    next.splice(index, 0, createRow(Array(Math.max(columnCount(rows), 1)).fill('')))
    return next
}

export const deleteRow = (rows: TableRow[], index: number): TableRow[] => rows.filter((_, r) => r !== index)

export const insertColumn = (rows: TableRow[], index: number): TableRow[] =>
    rows.map((row) => {
        const cells = [...cellsOf(row)]
        cells.splice(Math.min(index, cells.length), 0, '')
        return { ...row, cells }
    })

export const deleteColumn = (rows: TableRow[], index: number): TableRow[] =>
    rows.map((row) => ({ ...row, cells: cellsOf(row).filter((_, c) => c !== index) }))

/** Compares content only, so the editor echoing our own save back is not treated as an outside change. */
export const sameRows = (a: TableRow[], b: TableRow[]) =>
    a === b ||
    (a.length === b.length &&
        a.every((row, r) => {
            const mine = cellsOf(row)
            const theirs = cellsOf(b[r])
            return row._key === b[r]._key && mine.length === theirs.length && mine.every((cell, c) => cell === theirs[c])
        }))

/**
 * Tidies a pasted grid: drops rows and trailing columns that are empty
 * everywhere, then pads short rows so every row has the same column count.
 */
export const normaliseGrid = (grid: string[][]): string[][] => {
    const rows = grid.map((row) => row.map((cell) => cell.replace(/\s+/g, ' ').trim())).filter((row) => row.some(Boolean))
    let width = rows.reduce((max, row) => Math.max(max, row.length), 0)
    while (width > 0 && rows.every((row) => !row[width - 1])) width--
    return rows.map((row) => Array.from({ length: width }, (_, c) => row[c] ?? ''))
}

export const gridToRows = (grid: string[][]): TableRow[] => normaliseGrid(grid).map((cells) => createRow(cells))
