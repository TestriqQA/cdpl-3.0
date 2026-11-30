import { type DeserializerRule, htmlToBlocks, randomKey } from '@portabletext/block-tools'
import { markdownToPortableText } from '@portabletext/markdown'
import type { ArraySchemaType, OnPasteFn } from 'sanity'
import { escapeCellText, formatCellLink, isAbsoluteSafeHref, isSafeHref } from '@/lib/table-cell-links'
import { gridToRows, TABLE_TYPE } from '../table/tableGrid'

type Block = { _type: string; _key?: string; [field: string]: unknown }
type MdSpan = { text?: string; marks?: string[] }
type MdBlock = { children?: MdSpan[]; markDefs?: { _key: string; _type: string; href?: string }[] }

const keyGenerator = () => randomKey(12)

// Markdown content with no place in the blog body (images, rules, raw HTML).
const DROP = '__dropOnPaste'

const CODE_LANGUAGES: Record<string, string> = {
    js: 'javascript',
    jsx: 'jsx',
    ts: 'typescript',
    tsx: 'tsx',
    py: 'python',
    sh: 'sh',
    bash: 'sh',
    shell: 'sh',
    zsh: 'sh',
    yml: 'yaml',
    md: 'markdown',
    'c#': 'csharp',
    cs: 'csharp',
}

const cellLink = (text: string, href: string) => {
    const label = text.replace(/\s+/g, ' ').trim()
    if (!isAbsoluteSafeHref(href)) return escapeCellText(text)
    return formatCellLink(label || href.trim(), href)
}

const cellFromBlocks = (blocks: object[]) =>
    blocks
        .map((block) => {
            const { children = [], markDefs = [] } = block as MdBlock
            const hrefs = new Map(markDefs.filter((d) => d._type === 'link' && d.href).map((d) => [d._key, d.href as string]))
            let out = ''
            let open: { href: string; text: string } | null = null
            const close = () => {
                if (open) out += cellLink(open.text, open.href)
                open = null
            }
            for (const child of children) {
                const text = child.text ?? ''
                const href = child.marks?.map((mark) => hrefs.get(mark)).find(Boolean)
                if (href && open?.href === href) {
                    open.text += text
                    continue
                }
                close()
                if (href) open = { href, text }
                else out += escapeCellText(text)
            }
            close()
            return out
        })
        .join(' ')

const tidy = (blocks: Block[]) =>
    blocks.flatMap((block) => {
        if (block._type === DROP) return []
        const children = (block as { children?: Block[] }).children
        if (block._type !== 'block' || !Array.isArray(children)) return [block]
        const kept = children.filter((child) => child._type !== DROP)
        const hasText = kept.some((child) => child._type !== 'span' || ((child as { text?: string }).text ?? '').trim() !== '')
        return hasText ? [{ ...block, children: kept }] : []
    })

const DELIMITER_ROW = /^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/
const QUOTE_PREFIX = /^\s*(>\s?)+/

const mightHoldMarkdownTable = (text: string) =>
    text.includes('|') &&
    text.split(/\r?\n/).some((raw) => {
        const line = raw.replace(QUOTE_PREFIX, '')
        return line.includes('|') && line.includes('-') && DELIMITER_ROW.test(line)
    })

// Converts the whole paste when it holds a markdown table; otherwise leaves it to the editor.
export function markdownTableToBlocks(markdown: string): Block[] | undefined {
    if (!mightHoldMarkdownTable(markdown)) return undefined
    let foundTable = false
    const drop = () => ({ _type: DROP, _key: keyGenerator() })

    const blocks = markdownToPortableText(markdown, {
        keyGenerator,
        // H1 is the post title (BLG-141).
        block: {
            normal: () => 'normal',
            blockquote: () => 'blockquote',
            h1: () => 'h2',
            h2: () => 'h2',
            h3: () => 'h3',
            h4: () => 'h4',
            h5: () => 'h4',
            h6: () => 'h4',
        },
        listItem: { bullet: () => 'bullet', number: () => 'number' },
        marks: {
            strong: () => 'strong',
            em: () => 'em',
            code: () => 'code',
            strikeThrough: () => 'strike-through',
            link: ({ context, value }) =>
                isSafeHref(value.href) ? { _type: 'link', _key: context.keyGenerator(), href: value.href.trim() } : undefined,
        },
        types: {
            table: ({ context, value }) => {
                const rows = gridToRows(value.rows.map((row) => row.cells.map((cell) => cellFromBlocks(cell.value))))
                if (rows.length === 0) return drop()
                foundTable = true
                return { _type: TABLE_TYPE, _key: context.keyGenerator(), rows }
            },
            code: ({ context, value }) => {
                const fence = value.language?.toLowerCase()
                const language = fence ? (CODE_LANGUAGES[fence] ?? fence) : undefined
                return { _type: 'code', _key: context.keyGenerator(), code: value.code, ...(language ? { language } : {}) }
            },
            image: drop,
            horizontalRule: drop,
            html: drop,
        },
    })

    return foundTable ? tidy(blocks as Block[]) : undefined
}

const isTableElement = (node: Node): node is HTMLTableElement =>
    node.nodeType === 1 && (node as Element).tagName.toLowerCase() === 'table'

const SKIPPED_TAGS = new Set(['script', 'style', 'template', 'noscript'])
const SPACED_TAGS = new Set(['br', 'p', 'div', 'li', 'tr', 'td', 'th', 'table', 'section', 'article', 'blockquote', 'hr'])

const plainText = (node: Node): string => {
    if (node.nodeType === 3) return node.nodeValue ?? ''
    if (node.nodeType !== 1) return ''
    const tag = (node as Element).tagName.toLowerCase()
    if (SKIPPED_TAGS.has(tag)) return ''
    const inner = Array.from(node.childNodes).map(plainText).join('')
    return SPACED_TAGS.has(tag) ? ` ${inner} ` : inner
}

const cellText = (node: Node): string => {
    if (node.nodeType === 3) return escapeCellText(node.nodeValue ?? '')
    if (node.nodeType !== 1) return ''
    const el = node as Element
    const tag = el.tagName.toLowerCase()
    if (SKIPPED_TAGS.has(tag)) return ''
    if (tag === 'a' && el.getAttribute('href')) return cellLink(plainText(el), el.getAttribute('href') as string)
    const inner = Array.from(node.childNodes).map(cellText).join('')
    return SPACED_TAGS.has(tag) ? ` ${inner} ` : inner
}

const readHtmlTable = (table: HTMLTableElement): string[][] =>
    Array.from(table.rows).map((row) =>
        Array.from(row.cells).flatMap((cell) => {
            const span = Math.max(1, Math.min(cell.colSpan || 1, 50))
            return [cellText(cell), ...Array(span - 1).fill('')]
        }),
    )

const CODE_VIEW = /\b(highlight|blob|code|diff|line-?num(ber)?s?|lineno|gutter|hljs)(?![a-z])/i

// Layout tables and code views are left to the normal paste.
const isDataTable = (table: HTMLTableElement, grid: string[][]) => {
    if (grid.length === 0 || grid[0].length < 2) return false
    if (table.querySelector('h1, h2, h3, h4, h5, h6, ul, ol, pre, blockquote')) return false
    const classes = [table, ...Array.from(table.querySelectorAll('tr, td, th'))].map((el) => el.getAttribute('class') ?? '').join(' ')
    return !CODE_VIEW.test(classes)
}

export function htmlTableToBlocks(html: string, schemaType: ArraySchemaType): Block[] | undefined {
    if (!/<table[\s>]/i.test(html)) return undefined
    let foundTable = false

    const tableRule: DeserializerRule = {
        deserialize(el) {
            if (!isTableElement(el)) return undefined
            const rows = gridToRows(readHtmlTable(el))
            if (!isDataTable(el, rows.map((row) => row.cells))) return undefined
            foundTable = true
            return { _type: TABLE_TYPE, _key: keyGenerator(), rows }
        },
    }

    const blocks = htmlToBlocks(html, schemaType, { keyGenerator, rules: [tableRule] }) as Block[]
    return foundTable ? blocks : undefined
}

export const handleBlogPaste: OnPasteFn = ({ event, schemaTypes }) => {
    const clipboard = event.clipboardData
    if (!clipboard) return undefined
    if (Array.from(clipboard.types ?? []).includes('application/x-portable-text')) return undefined

    try {
        // Plain text first: VS Code also puts HTML on the clipboard, which the editor would prefer.
        const fromMarkdown = markdownTableToBlocks(clipboard.getData('text/plain'))
        if (fromMarkdown) return { insert: fromMarkdown }

        const html = clipboard.getData('text/html')
        const fromHtml = html ? htmlTableToBlocks(html, schemaTypes.portableText) : undefined
        if (fromHtml) return { insert: fromHtml }
    } catch (error) {
        console.warn('Could not convert the pasted table; pasting normally instead.', error)
    }
    return undefined
}
