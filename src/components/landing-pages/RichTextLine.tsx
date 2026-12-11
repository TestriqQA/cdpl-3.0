import type { RichText } from '@/data/landing-pages';

export default function RichTextLine({ text, boldClassName = 'font-semibold text-slate-900' }: { text: RichText; boldClassName?: string }) {
    return (
        <>
            {text.map((part, i) =>
                typeof part === 'string' ? (
                    <span key={i}>{part}</span>
                ) : (
                    <strong key={i} className={boldClassName}>
                        {part.bold}
                    </strong>
                ),
            )}
        </>
    );
}
