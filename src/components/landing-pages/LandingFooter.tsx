import Link from 'next/link';

export default function LandingFooter() {
    return (
        <footer className="bg-[#0f2a4d] text-blue-100/80">
            <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
                <p>© {new Date().getFullYear()} Cinute Digital Private Limited</p>
                <nav aria-label="Legal" className="flex gap-5">
                    <Link href="/privacy-policy" className="font-medium underline-offset-4 hover:text-brand hover:underline">
                        Privacy Policy
                    </Link>
                    <Link href="/terms-of-service" className="font-medium underline-offset-4 hover:text-brand hover:underline">
                        Terms of Service
                    </Link>
                </nav>
            </div>
        </footer>
    );
}
