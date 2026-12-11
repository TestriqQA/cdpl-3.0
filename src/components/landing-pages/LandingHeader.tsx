'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronDown, LayoutGrid } from 'lucide-react';
import Image from 'next/image';
import styles from './landing.module.css';

export default function LandingHeader({
    ctaLabel,
    ctaHref,
    links,
    variant = 'course',
}: {
    variant?: 'course' | 'workshop';
    ctaLabel?: string;
    ctaHref?: string;
    links?: Array<{ label: string; href: string }>;
}) {
    const [scrolled, setScrolled] = useState(false);
    const [heroInView, setHeroInView] = useState(true);
    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!menuOpen) return;
        const onPointer = (e: PointerEvent) => {
            if (!menuRef.current?.contains(e.target as Node)) setMenuOpen(false);
        };
        const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
        document.addEventListener('pointerdown', onPointer);
        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('pointerdown', onPointer);
            document.removeEventListener('keydown', onKey);
        };
    }, [menuOpen]);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        const hero = document.querySelector('[data-hero]');
        if (!hero) {
            setHeroInView(false);
            return;
        }
        const observer = new IntersectionObserver(([entry]) => setHeroInView(entry.isIntersecting), { rootMargin: '-64px 0px 0px 0px' });
        observer.observe(hero);
        return () => observer.disconnect();
    }, []);

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
                scrolled ? 'border-slate-900/10 bg-white/90 backdrop-blur-md' : 'border-transparent bg-transparent'
            }`}
        >
            <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto] items-center gap-2 px-4 sm:gap-3 py-2 sm:px-6 lg:grid-cols-[1fr_auto_1fr] lg:px-8">
                <div className="flex items-center gap-2.5">
                    <Image src="/cdpl-logo.png" alt="" width={40} height={40} className="h-8 w-8" priority />
                    <span className={`${styles.display} whitespace-nowrap text-base font-extrabold leading-none text-black sm:text-lg`}>Cinute Digital</span>
                </div>
                {links && links.length > 0 ? (
                    <nav aria-label="Other workshops" className="hidden items-center gap-6 lg:flex">
                        <span className="text-sm text-slate-400">Other workshops</span>
                        <span aria-hidden className="h-4 w-px bg-slate-300" />
                        {links.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="text-sm font-medium text-slate-600 transition-colors hover:text-brand focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                            >
                                {link.label}
                            </a>
                        ))}
                    </nav>
                ) : (
                    <span className="hidden lg:block" />
                )}
                <div className="flex items-center justify-end gap-2 sm:gap-3">
                    {links && links.length > 0 && (
                        <div ref={menuRef} className="lg:hidden sm:relative">
                            <button
                                type="button"
                                aria-expanded={menuOpen}
                                aria-controls="workshop-menu"
                                aria-label="Other workshops"
                                onClick={() => setMenuOpen((o) => !o)}
                                className={`flex items-center gap-1 rounded-full py-1.5 text-sm font-semibold text-slate-700 transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${heroInView ? 'px-2.5' : 'max-sm:px-2 sm:px-2.5'}`}
                            >
                                <LayoutGrid className={heroInView ? 'hidden' : 'h-4 w-4 sm:hidden'} aria-hidden />
                                <span className={heroInView ? '' : 'max-sm:hidden'}>Workshops</span>
                                <ChevronDown className={`h-4 w-4 transition-transform ${menuOpen ? 'rotate-180' : ''} ${heroInView ? '' : 'max-sm:hidden'}`} aria-hidden />
                            </button>
                            {menuOpen && (
                                <div
                                    id="workshop-menu"
                                    className="absolute inset-x-4 top-full mt-1 rounded-2xl sm:inset-x-auto sm:right-0 sm:mt-2 sm:w-60 bg-white p-2 shadow-[0_20px_50px_-12px_rgb(15_23_42/0.3)] ring-1 ring-slate-200"
                                >
                                    <p className="px-3 pb-1 pt-2 text-xs text-slate-400">Other workshops</p>
                                    {links.map((link) => (
                                        <a
                                            key={link.href}
                                            href={link.href}
                                            className="block rounded-xl px-3 py-2.5 text-[15px] font-semibold text-slate-800 transition-colors hover:bg-brand/10 hover:text-brand"
                                        >
                                            {link.label}
                                        </a>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                    {ctaLabel && ctaHref && (
                        <a
                            href={ctaHref}
                            aria-hidden={heroInView}
                            tabIndex={heroInView ? -1 : undefined}
                            className={`${heroInView ? `pointer-events-none translate-y-1 opacity-0 ${links?.length ? 'max-sm:hidden' : ''}` : 'opacity-100'} ${variant === 'workshop' ? 'bg-slate-900 py-1.5 text-white hover:bg-slate-700 sm:py-2' : 'border-2 border-[#193d6d] bg-[#193d6d] py-1 text-white hover:border-brand hover:bg-brand hover:text-slate-900 sm:py-1.5'} rounded-full px-3.5 text-sm font-semibold transition duration-300 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:px-5`}
                        >
                            {ctaLabel}
                        </a>
                    )}
                </div>
            </div>
        </header>
    );
}
