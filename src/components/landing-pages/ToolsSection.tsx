import Image from 'next/image';
import { Check } from 'lucide-react';
import type { CourseLandingPage } from '@/data/landing-pages';
import InView from './InView';
import styles from './landing.module.css';

export default function ToolsSection({ tools }: { tools: CourseLandingPage['tools'] }) {
    return (
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <h2 className={`${styles.display} text-center text-3xl font-extrabold text-slate-900 sm:text-4xl`}>{tools.heading}</h2>
            <p className="mx-auto mt-2 max-w-[55ch] text-center text-lg text-slate-600">{tools.intro}</p>
            <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
                <div>
                    <div className="space-y-6">
                        {tools.groups.map((group) => (
                            <InView key={group.module} threshold={0.4}>
                                <h3 className="text-sm font-bold text-slate-900">{group.module}</h3>
                                <ul className="mt-2 flex flex-wrap gap-2.5">
                                    {group.tools.map((tool, i) => {
                                        return (
                                            <li
                                                key={tool.name}
                                                className={`${styles.tile} flex items-center gap-2.5 rounded-full border-2 border-slate-900/10 bg-white py-1.5 pl-1.5 pr-4 hover:border-brand`}
                                                style={{ '--i': i } as React.CSSProperties}
                                            >
                                                {tool.logo ? (
                                                    <Image
                                                        src={tool.logo}
                                                        alt=""
                                                        width={28}
                                                        height={28}
                                                        unoptimized
                                                        className="h-8 w-8 rounded-full bg-slate-50 object-contain p-1"
                                                    />
                                                ) : (
                                                    <span
                                                        aria-hidden
                                                        className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-[11px] font-bold text-slate-900"
                                                    >
                                                        {tool.name
                                                            .split(' ')
                                                            .map((w) => w[0])
                                                            .join('')}
                                                    </span>
                                                )}
                                                <span className="text-sm font-semibold text-slate-800">{tool.name}</span>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </InView>
                        ))}
                    </div>
                </div>

                <div className="self-start rounded-2xl bg-slate-900 p-7 text-white sm:p-8 lg:sticky lg:top-24">
                    <h3 className={`${styles.display} text-2xl font-bold leading-tight`}>{tools.skillsHeading}</h3>
                    <ul className="mt-5 space-y-3.5">
                        {tools.skills.map((skill) => (
                            <li key={skill} className="flex gap-3 leading-relaxed text-slate-200">
                                <Check className="mt-1 h-4 w-4 shrink-0 text-brand" strokeWidth={3} aria-hidden />
                                {skill}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
