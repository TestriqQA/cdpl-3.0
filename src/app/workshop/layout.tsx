import { Inter, Plus_Jakarta_Sans } from 'next/font/google';

const display = Plus_Jakarta_Sans({
    subsets: ['latin'],
    weight: ['600', '700', '800'],
    variable: '--font-lp-display',
    display: 'swap',
});

const body = Inter({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700'],
    variable: '--font-lp-body',
    display: 'swap',
});

export default function WorkshopPagesLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className={`${display.variable} ${body.variable}`}>
            <style>{'html{scroll-padding-top:0}'}</style>
            {children}
        </div>
    );
}
