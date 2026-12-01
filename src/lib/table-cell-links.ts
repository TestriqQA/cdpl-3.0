// Table cells are plain strings; links are stored inside them as [label](url).

export type CellLink = { type: 'link'; text: string; href: string; start: number; end: number }
export type CellPart = { type: 'text'; text: string } | CellLink

const MAX_CELL_LENGTH = 10_000

export function isSafeHref(href: string): boolean {
    const value = href.trim()
    if (!value || /[\u0000-\u001f\u007f]/.test(value)) return false
    // Browsers treat /\host like //host, so a path may not start with either.
    if (/^(\/(?![/\\])|#|\?)/.test(value)) return true
    try {
        return ['http:', 'https:', 'mailto:', 'tel:'].includes(new URL(value).protocol)
    } catch {
        return false
    }
}

// Pasted relative links point at the source site, not ours.
export const isAbsoluteSafeHref = (href: string) => isSafeHref(href) && /^(https?:|mailto:|tel:)/i.test(href.trim())

const unescapeText = (text: string) => text.replace(/\\([[\]])/g, '$1')

function readLink(text: string, open: number) {
    let label = ''
    let i = open + 1
    for (; i < text.length; i++) {
        const ch = text[i]
        if (ch === '\\' && i + 1 < text.length && '[]\\'.includes(text[i + 1])) {
            label += text[++i]
            continue
        }
        if (ch === '[') return null
        if (ch === ']') break
        label += ch
    }
    if (i >= text.length || text[i + 1] !== '(') return null

    let depth = 0
    let j = i + 2
    for (; j < text.length; j++) {
        const ch = text[j]
        if (/\s/.test(ch)) return null
        if (ch === '(') depth++
        else if (ch === ')') {
            if (depth === 0) break
            depth--
        }
    }
    if (j >= text.length) return null
    const href = text.slice(i + 2, j)
    if (!label.trim() || !href) return null
    return { label, href, end: j + 1 }
}

export function parseCell(cell: unknown): CellPart[] {
    const text = typeof cell === 'string' ? cell.slice(0, MAX_CELL_LENGTH) : cell == null ? '' : String(cell)
    const parts: CellPart[] = []
    let plain = ''
    const pushText = () => {
        if (plain) parts.push({ type: 'text', text: unescapeText(plain) })
        plain = ''
    }

    for (let i = 0; i < text.length; i++) {
        const ch = text[i]
        if (ch === '\\' && (text[i + 1] === '[' || text[i + 1] === ']')) {
            plain += ch + text[++i]
            continue
        }
        if (ch === '[') {
            const link = readLink(text, i)
            if (link) {
                pushText()
                parts.push(
                    isSafeHref(link.href)
                        ? { type: 'link', text: link.label, href: link.href, start: i, end: link.end }
                        : { type: 'text', text: link.label },
                )
                i = link.end - 1
                continue
            }
        }
        plain += ch
    }
    pushText()
    return parts
}

export const cellHasLink = (cell: unknown) => parseCell(cell).some((part) => part.type === 'link')

export const cellPlainText = (cell: unknown) =>
    parseCell(cell)
        .map((part) => part.text)
        .join('')

export const escapeCellText = (text: string) => text.replace(/[[\]]/g, (ch) => `\\${ch}`)

export function formatCellLink(label: string, href: string): string {
    const safeLabel = label.replace(/[\\[\]]/g, (ch) => `\\${ch}`)
    let url = href.trim().replace(/\s/g, (ch) => encodeURIComponent(ch))
    let depth = 0
    let balanced = true
    for (const ch of url) {
        if (ch === '(') depth++
        else if (ch === ')' && --depth < 0) balanced = false
    }
    if (!balanced || depth !== 0) url = url.replace(/[()]/g, (ch) => (ch === '(' ? '%28' : '%29'))
    return `[${safeLabel}](${url})`
}

export const linkAt = (cell: string, index: number) =>
    parseCell(cell).find((part): part is CellLink => part.type === 'link' && index >= part.start && index <= part.end)
