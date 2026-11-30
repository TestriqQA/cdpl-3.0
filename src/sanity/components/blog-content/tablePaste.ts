import { type DeserializerRule, htmlToBlocks, randomKey } from '@portabletext/block-tools'
import { markdownToPortableText } from '@portabletext/markdown'
import type { ArraySchemaType, OnPasteFn } from 'sanity'
import { gridToRows, TABLE_TYPE } from '../table/tableGrid'

/** A pasted block as handed to the editor. */
type Block = { _type: string; _key?: string; [field: string]: unknown }

const keyGenerator = () => randomKey(12)

/** Marks markdown things the blog body has no place for (images, rules, raw HTML) so they can be removed. */
const DROP = '__dropOnPaste'

// Markdown fence names → @sanity/code-input language values.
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

const textOf = (blocks: object[]) =>
    blocks
        .map((block) => ((block as { children?: { text?: string }[] }).children ?? []).map((child) => child.text ?? '').join(''))
        .join(' ')

/** Removes DROP markers and any text block left with no text. */
const tidy = (blocks: Block[]) =>
    blocks.flatMap((block) => {
        if (block._type === DROP) return []
        const children = (block as { children?: Block[] }).children
        if (block._type !== 'block' || !Array.isArray(children)) return [block]
        const kept = children.filter((child) => child._type !== DROP)
        const hasText = kept.some((child) => child._type !== 'span' || ((child as { text?: string }).text ?? '').trim() !== '')
        return hasText ? [{ ...block, children: kept }] : []
    })

/** A GFM delimiter row such as `|---|:---:|` or `--- | ---`. */
const DELIMITER_ROW = /^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/

/** Leading `>` quote markers, so a table inside a markdown quote is still spotted. */
const QUOTE_PREFIX = /^\s*(>\s?)+/

const mightHoldMarkdownTable = (text: string) =>
    text.includes('|') &&
    text.split(/\r?\n/).some((raw) => {
        const line = raw.replace(QUOTE_PREFIX, '')
        return line.includes('|') && line.includes('-') && DELIMITER_ROW.test(line)
    })

/**
 * Links the blog may render: web, mail, phone, same-site paths and anchors.
 * Anything else (javascript:, data:, vbscript: …) would become a live href on
 * the public page, so those keep their text but lose the link.
 */
export const isSafeHref = (href: string) => {
    const value = href.trim()
    if (/^(\/(?!\/)|#|\?)/.test(value)) return true
    try {
        return ['http:', 'https:', 'mailto:', 'tel:'].includes(new URL(value).protocol)
    } catch {
        return false
    }
}

/**
 * Converts pasted markdown that contains at least one table. The whole paste
 * is converted so the text around the table keeps its headings, lists, bold
 * and links. Returns undefined when there is no table, leaving the paste to
 * the editor as before.
 */
export function markdownTableToBlocks(markdown: string): Block[] | undefined {
    if (!mightHoldMarkdownTable(markdown)) return undefined
    let foundTable = false
    const drop = () => ({ _type: DROP, _key: keyGenerator() })

    const blocks = markdownToPortableText(markdown, {
        keyGenerator,
        // H1 is reserved for the post title (BLG-141); H5/H6 don't exist in the body.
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
                const rows = gridToRows(value.rows.map((row) => row.cells.map((cell) => textOf(cell.value))))
                // A table with no text at all would only leave an empty table block behind.
                if (rows.length === 0) return drop()
                foundTable = true
                return { _type: TABLE_TYPE, _key: context.keyGenerator(), rows }
            },
            code: ({ context, value }) => {
                const fence = value.language?.toLowerCase()
                const language = fence ? (CODE_LANGUAGES[fence] ?? fence) : undefined
                return { _type: 'code', _key: context.keyGenerator(), code: value.code, ...(language ? { language } : {}) }
            },
            // A markdown image is only a URL; a Sanity image needs an uploaded asset.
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

/** A cell's text, with a space wherever a line break or block boundary was (textContent would glue those words). */
const cellText = (node: Node): string => {
    if (node.nodeType === 3) return node.nodeValue ?? ''
    if (node.nodeType !== 1) return ''
    const tag = (node as Element).tagName.toLowerCase()
    if (SKIPPED_TAGS.has(tag)) return ''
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

/** Code views (GitHub, GitLab, diff viewers) lay lines out as a table of line numbers and code. */
const CODE_VIEW = /\b(highlight|blob|code|diff|line-?num(ber)?s?|lineno|gutter|hljs)(?![a-z])/i

/**
 * Whether a pasted <table> holds data worth keeping as a table. Pages also
 * use tables for layout or code listings; those are left to the normal paste,
 * which turns their content into paragraphs as before.
 */
const isDataTable = (table: HTMLTableElement, grid: string[][]) => {
    if (grid.length === 0 || grid[0].length < 2) return false
    if (table.querySelector('h1, h2, h3, h4, h5, h6, ul, ol, pre, blockquote')) return false
    const classes = [table, ...Array.from(table.querySelectorAll('tr, td, th'))].map((el) => el.getAttribute('class') ?? '').join(' ')
    return !CODE_VIEW.test(classes)
}

/**
 * Converts pasted HTML that contains a table (from a web page, GitHub,
 * Google Docs, Google Sheets or Excel). Uses the editor's own HTML converter
 * with one extra rule for tables, so everything around the table pastes as it
 * did before. Returns undefined when there is no usable table.
 */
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

/**
 * Paste handler for the blog body: turns pasted tables into real table
 * blocks. Anything without a table falls through to the editor's normal paste.
 */
export const handleBlogPaste: OnPasteFn = ({ event, schemaTypes }) => {
    const clipboard = event.clipboardData
    if (!clipboard) return undefined
    // Copy and paste inside the Studio already keeps tables intact.
    if (Array.from(clipboard.types ?? []).includes('application/x-portable-text')) return undefined

    try {
        // Read the plain text first: VS Code and similar editors also put HTML
        // on the clipboard, which the editor would otherwise prefer.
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
