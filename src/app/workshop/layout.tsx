import { landingFonts } from '@/app/fonts/landing';

export default function WorkshopPagesLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className={landingFonts}>
            <style>{'html{scroll-padding-top:0}'}</style>
            {children}
        </div>
    );
}
