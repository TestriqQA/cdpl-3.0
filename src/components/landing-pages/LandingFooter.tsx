import Link from 'next/link';

export default function LandingFooter() {
    return (
        <footer className="bg-slate-950 text-slate-400">
            <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
                <p>© {new Date().getFullYear()} Cinute Digital Private Limited</p>
                <nav aria-label="Legal" className="flex gap-5">
                    <Link href="/privacy-policy" className="hover:text-white">
                        Privacy Policy
                    </Link>
                    <Link href="/terms-of-service" className="hover:text-white">
                        Terms of Service
                    </Link>
                </nav>
            </div>
        </footer>
    );
}
