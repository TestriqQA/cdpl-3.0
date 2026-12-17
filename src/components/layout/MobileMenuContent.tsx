"use client";

import Link from "next/link";
import { ChevronDown, ChevronRight, GraduationCap } from "lucide-react";
import { usePathname } from "next/navigation";
import { Fragment, useState } from "react";
import { courseCategories, isMasterProgram, mainProgramsFirst } from "@/data/courses/catalog";

type MobileMenuContentProps = {
    closeMenu: () => void;
    openEnquire: () => void;
};

export default function MobileMenuContent({ closeMenu, openEnquire }: MobileMenuContentProps) {
    const pathname = usePathname();

    const [mobileSections, setMobileSections] = useState<{
        courses: boolean;
        jobs: boolean;
        about: boolean;
        openCategoryId: string | null;
    }>({
        courses: false,
        jobs: false,
        about: false,
        openCategoryId: null,
    });

    const toggleMobileSection = (key: "courses" | "jobs" | "about") => {
        setMobileSections((s) => {
            const next = { ...s, [key]: !s[key] };
            if (key === "courses" && s.courses) next.openCategoryId = null;
            return next;
        });
    };

    const toggleMobileCategory = (categoryId: string) => {
        setMobileSections((s) => ({ ...s, openCategoryId: s.openCategoryId === categoryId ? null : categoryId }));
    };

    const isCoursesMenuOpen = mobileSections.courses;

    return (
        <div className="px-4 pt-2 pb-6 space-y-1">
            <Link
                href="/"
                title="Home"
                className={`block px-4 py-3 rounded-lg transition-colors text-sm sm:text-base active:text-orange-500 focus:text-orange-500 active:transition-none focus:transition-none outline-none ${pathname === "/" ? "text-brand font-semibold bg-white" : "text-slate-700 hover:text-brand hover:bg-white"}`}
                onClick={closeMenu}
            >
                <span className="nav-link-bold" data-text="Home">Home</span>
            </Link>

            {/* Mobile Courses Accordion */}
            <div className="space-y-2">
                <button
                    onClick={() => toggleMobileSection("courses")}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors text-sm sm:text-base active:text-orange-500 focus:text-orange-500 active:transition-none focus:transition-none outline-none ${isCoursesMenuOpen ? "text-brand font-semibold bg-white" : "text-slate-700 hover:text-brand hover:bg-white"}`}
                    aria-expanded={mobileSections.courses}
                    aria-controls="mobile-courses"
                >
                    <span className="nav-link-bold" data-text="Courses">Courses</span>
                    <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${mobileSections.courses ? "rotate-180" : ""}`}
                    />
                </button>

                {mobileSections.courses && (
                    <div id="mobile-courses" className="pl-4 space-y-2">
                        {courseCategories.map((category) => {
                            const isOpen = mobileSections.openCategoryId === category.id;
                            return (
                                <div key={category.id} className="space-y-2">
                                    <button
                                        onClick={() => toggleMobileCategory(category.id)}
                                        className="w-full flex items-center justify-between px-4 py-2 text-sm text-slate-600 hover:text-brand hover:bg-white active:text-orange-500 focus:text-orange-500 active:transition-none focus:transition-none rounded-lg transition-colors outline-none"
                                        aria-expanded={isOpen}
                                        aria-controls={`mobile-category-${category.id}`}
                                    >
                                        <span>{category.name}</span>
                                        <ChevronRight
                                            className={`h-4 w-4 transition-transform duration-200 ${isOpen ? "rotate-90" : ""}`}
                                        />
                                    </button>

                                    {isOpen && (
                                        <div id={`mobile-category-${category.id}`} className="pl-4 space-y-1">
                                            {mainProgramsFirst(category.courses).map((course, idx, list) => {
                                                const href = course.slug ? `/${course.slug}` : undefined;
                                                const isMain = isMasterProgram(course);
                                                const mainClasses = isMain ? "border border-orange-200 bg-orange-50/70 font-semibold text-slate-900 " : "";
                                                const mainCount = list.filter(isMasterProgram).length;
                                                const trackNo = category.tracksLabel && mainCount > 0 && !isMain ? idx - mainCount + 1 : 0;
                                                return (
                                                <Fragment key={idx}>
                                                {trackNo === 1 && (
                                                    <p className="px-4 pt-3 pb-1 text-xs font-semibold uppercase tracking-wider text-slate-500">{category.tracksLabel}</p>
                                                )}
                                                {href ? (
                                                    <Link
                                                        href={href}
                                                        title={course.name}
                                                        className={`flex items-start gap-1.5 px-4 py-2 text-sm rounded-lg transition-colors active:text-orange-500 focus:text-orange-500 active:transition-none focus:transition-none outline-none ${mainClasses}${pathname === href ? "text-brand font-semibold bg-white" : "text-slate-600 hover:text-brand hover:bg-white"}`}
                                                        onClick={closeMenu}
                                                    >
                                                        {isMain ? (
                                                            <GraduationCap className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand" aria-hidden="true" />
                                                        ) : trackNo ? (
                                                            <span className="mt-0.5 grid h-4 w-4 flex-shrink-0 place-items-center rounded bg-orange-50 text-[10px] font-bold text-brand" aria-hidden="true">{trackNo}</span>
                                                        ) : (
                                                            <span aria-hidden="true">&bull;</span>
                                                        )}
                                                        <span className="nav-link-bold" data-text={course.name}>{course.name}</span>
                                                    </Link>
                                                ) : (
                                                    <div
                                                        className={`block px-4 py-2 text-sm text-slate-600 rounded-lg ${mainClasses}`}
                                                    >
                                                        &bull; {course.name}
                                                    </div>
                                                )}
                                                </Fragment>
                                                );
                                            })}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                        <Link
                            href="/courses"
                            title="View All Courses"
                            className={`block px-4 py-2 text-sm font-semibold active:text-orange-500 focus:text-orange-500 active:transition-none focus:transition-none outline-none ${pathname === "/courses" ? "text-brand" : "text-brand hover:text-brand"}`}
                            onClick={closeMenu}
                        >
                            <span className="nav-link-bold" data-text="View All Courses &rarr;">View All Courses &rarr;</span>
                        </Link>
                    </div>
                )}
            </div>

            {/* Mobile Services Link */}
            <Link
                href="/services"
                title="Services"
                className={`block px-4 py-3 rounded-lg transition-colors text-sm sm:text-base active:bg-white active:text-orange-500 focus:text-orange-500 active:transition-none focus:transition-none outline-none ${pathname.startsWith("/services") ? "text-brand font-semibold bg-white" : "text-slate-700 hover:text-brand hover:bg-white"}`}
                onClick={closeMenu}
            >
                <span className="nav-link-bold" data-text="Services">Services</span>
            </Link>

            {/* Mobile Jobs Accordion */}
            <div className="space-y-2">
                <button
                    onClick={() => toggleMobileSection("jobs")}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors text-sm sm:text-base active:bg-white active:text-orange-500 focus:text-orange-500 active:transition-none focus:transition-none outline-none ${pathname.startsWith("/jobs") && pathname !== "/jobs/careers" ? "text-brand font-semibold bg-white" : "text-slate-700 hover:text-brand hover:bg-white"}`}
                    aria-expanded={mobileSections.jobs}
                    aria-controls="mobile-jobs"
                >
                    <span className="nav-link-bold" data-text="Jobs">Jobs</span>
                    <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${mobileSections.jobs ? "rotate-180" : ""}`}
                    />
                </button>
                {mobileSections.jobs && (
                    <div id="mobile-jobs" className="pl-4 space-y-1">
                        <Link
                            href="/jobs/live-jobs"
                            title="Live Jobs"
                            className={`block px-4 py-2 text-sm rounded-lg transition-colors active:bg-white active:text-orange-500 focus:text-orange-500 active:transition-none focus:transition-none outline-none ${pathname === "/jobs/live-jobs" ? "text-brand font-semibold bg-white" : "text-slate-600 hover:text-brand hover:bg-white"}`}
                            onClick={closeMenu}
                        >
                            &bull; <span className="nav-link-bold" data-text="Live Jobs">Live Jobs</span>
                        </Link>
                        <Link
                            href="/jobs/placements"
                            title="Placements"
                            className={`block px-4 py-2 text-sm rounded-lg transition-colors active:bg-white active:text-orange-500 focus:text-orange-500 active:transition-none focus:transition-none outline-none ${pathname === "/jobs/placements" ? "text-brand font-semibold bg-white" : "text-slate-600 hover:text-brand hover:bg-white"}`}
                            onClick={closeMenu}
                        >
                            &bull; <span className="nav-link-bold" data-text="Placements">Placements</span>
                        </Link>
                        <Link
                            href="/jobs/job-openings"
                            title="Job Openings"
                            className={`block px-4 py-2 text-sm rounded-lg transition-colors active:bg-white active:text-orange-500 focus:text-orange-500 active:transition-none focus:transition-none outline-none ${pathname === "/jobs/job-openings" ? "text-brand font-semibold bg-white" : "text-slate-600 hover:text-brand hover:bg-white"}`}
                            onClick={closeMenu}
                        >
                            &bull; <span className="nav-link-bold" data-text="Job Openings">Job Openings</span>
                        </Link>
                    </div>
                )}
            </div>

            {/* Mobile About Accordion */}
            <div className="space-y-2">
                <button
                    onClick={() => toggleMobileSection("about")}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors text-sm sm:text-base active:bg-white active:text-orange-500 focus:text-orange-500 active:transition-none focus:transition-none outline-none ${pathname.startsWith("/about") || pathname.startsWith("/our-team") || pathname === "/jobs/careers" ? "text-brand font-semibold bg-white" : "text-slate-700 hover:text-brand hover:bg-white"}`}
                    aria-expanded={mobileSections.about}
                    aria-controls="mobile-about"
                >
                    <span className="nav-link-bold" data-text="About">About</span>
                    <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${mobileSections.about ? "rotate-180" : ""}`}
                    />
                </button>
                {mobileSections.about && (
                    <div id="mobile-about" className="pl-4 space-y-1">
                        <Link
                            href="/about-us"
                            title="About CDPL"
                            className={`block px-4 py-2 text-sm rounded-lg transition-colors active:bg-white active:text-orange-500 focus:text-orange-500 active:transition-none focus:transition-none outline-none ${pathname === "/about-us" ? "text-brand font-semibold bg-white" : "text-slate-600 hover:text-brand hover:bg-white"}`}
                            onClick={closeMenu}
                        >
                            &bull; <span className="nav-link-bold" data-text="About CDPL">About CDPL</span>
                        </Link>
                        <Link
                            href="/our-team"
                            title="Our Team"
                            className={`block px-4 py-2 text-sm rounded-lg transition-colors active:bg-white active:text-orange-500 focus:text-orange-500 active:transition-none focus:transition-none outline-none ${pathname === "/our-team" ? "text-brand font-semibold bg-white" : "text-slate-600 hover:text-brand hover:bg-white"}`}
                            onClick={closeMenu}
                        >
                            &bull; <span className="nav-link-bold" data-text="Our Team">Our Team</span>
                        </Link>
                        <Link
                            href="/jobs/careers"
                            title="Careers"
                            className={`block px-4 py-2 text-sm rounded-lg transition-colors active:bg-white active:text-orange-500 focus:text-orange-500 active:transition-none focus:transition-none outline-none ${pathname === "/jobs/careers" ? "text-brand font-semibold bg-white" : "text-slate-600 hover:text-brand hover:bg-white"}`}
                            onClick={closeMenu}
                        >
                            &bull; <span className="nav-link-bold" data-text="Careers">Careers</span>
                        </Link>
                    </div>
                )}
            </div>

            <Link
                href="/events"
                title="Events"
                className={`block px-4 py-3 rounded-lg transition-colors text-sm sm:text-base active:bg-white active:text-orange-500 focus:text-orange-500 active:transition-none focus:transition-none outline-none ${pathname.startsWith("/events") ? "text-brand font-semibold bg-white" : "text-slate-700 hover:text-brand hover:bg-white"}`}
                onClick={closeMenu}
            >
                <span className="nav-link-bold" data-text="Event">Event</span>
            </Link>
            <Link
                href="/mentors"
                title="Mentors"
                className={`block px-4 py-3 rounded-lg transition-colors text-sm sm:text-base active:bg-white active:text-orange-500 focus:text-orange-500 active:transition-none focus:transition-none outline-none ${pathname.startsWith("/mentors") ? "text-brand font-semibold bg-white" : "text-slate-700 hover:text-brand hover:bg-white"}`}
                onClick={closeMenu}
            >
                <span className="nav-link-bold" data-text="Mentors">Mentors</span>
            </Link>
            <Link
                href="/blog"
                title="Blog"
                className={`block px-4 py-3 rounded-lg transition-colors text-sm sm:text-base active:bg-white active:text-orange-500 focus:text-orange-500 active:transition-none focus:transition-none outline-none ${pathname.startsWith("/blog") ? "text-brand font-semibold bg-white" : "text-slate-700 hover:text-brand hover:bg-white"}`}
                onClick={closeMenu}
            >
                <span className="nav-link-bold" data-text="Blog">Blog</span>
            </Link>
            <Link
                href="/contact-us"
                title="Contact Us"
                className={`block px-4 py-3 rounded-lg transition-colors text-sm sm:text-base active:bg-white active:text-orange-500 focus:text-orange-500 active:transition-none focus:transition-none outline-none ${pathname.startsWith("/contact-us") ? "text-brand font-semibold bg-white" : "text-slate-700 hover:text-brand hover:bg-white"}`}
                onClick={closeMenu}
            >
                <span className="nav-link-bold" data-text="Contact">Contact</span>
            </Link>
            <button
                onClick={() => {
                    closeMenu();
                    openEnquire();
                }}
                className="w-full block px-4 py-3 bg-brand hover:bg-orange-600 text-white rounded-lg text-center text-sm sm:text-base font-semibold"
            >
                Free Demo
            </button>
        </div>
    );
}
