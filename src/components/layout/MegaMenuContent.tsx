"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Globe, GraduationCap } from "lucide-react";
import { courseCategories, isMasterProgram, mainProgramsFirst, type LogoItem } from "@/data/courses/catalog";

interface MegaMenuContentProps {
    closeMega: () => void;
}

export default function MegaMenuContent({ closeMega }: MegaMenuContentProps) {
    const [selectedCategory, setSelectedCategory] = useState<string>(courseCategories[0].id);
    const [hoveredCourse, setHoveredCourse] = useState<string | null>(null);
    const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

    // Derived
    const selectedCategoryData = courseCategories.find((cat) => cat.id === selectedCategory)!;
    const hoveredCourseData = selectedCategoryData?.courses.find((c) => c.name === hoveredCourse);

    // Right column logos: the hovered course's, otherwise the category's.
    const rightColumnBodies: LogoItem[] = (
        hoveredCourse
            ? hoveredCourseData?.rightColumnImages ?? []
            : selectedCategoryData?.rightColumnImages ?? []
    ).slice(0, 2);

    const displayDescription =
        hoveredCourse ? hoveredCourseData?.description : selectedCategoryData?.description;

    return (
        <div className="grid grid-cols-12 gap-4 p-4 lg:h-[25rem] lg:p-5">
            {/* Column 1: Categories */}
            <div className="col-span-12 sm:col-span-4 lg:col-span-4 flex min-h-0 flex-col border-r border-gray-200 pr-4">
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Categories</h3>
                <div className="min-h-0 flex-1 space-y-1 overflow-y-auto pr-2">
                    {courseCategories.map((category) => {
                        const href = category.slug ? `/${category.slug}` : undefined;
                        return href ? (
                            <Link
                                href={href}
                                key={category.id}
                                title={category.name}
                                onMouseEnter={() => {
                                    setSelectedCategory(category.id);
                                    setHoveredCategory(category.id);
                                    setHoveredCourse(null);
                                }}
                                onClick={() => setSelectedCategory(category.id)}
                                className={`w-full text-left px-3 py-1.5 rounded-lg transition-colors duration-200 flex items-center justify-between group text-sm font-medium ${selectedCategory === category.id ? "bg-orange-50 text-brand" : "text-gray-700 hover:bg-gray-50"
                                    }`}
                                aria-current={selectedCategory === category.id ? "true" : "false"}
                            >
                                <span>{category.name}</span>
                                <ChevronRight
                                    className={`h-4 w-4 transition-transform ${selectedCategory === category.id ? "text-brand" : "text-gray-400"
                                        }`}
                                />
                            </Link>
                        ) : (
                            <div
                                key={category.id}
                                onMouseEnter={() => {
                                    setSelectedCategory(category.id);
                                    setHoveredCategory(category.id);
                                    setHoveredCourse(null);
                                }}
                                onClick={() => setSelectedCategory(category.id)}
                                className={`w-full text-left px-3 py-1.5 rounded-lg transition-colors duration-200 flex items-center justify-between group text-sm font-medium ${selectedCategory === category.id ? "bg-orange-50 text-brand" : "text-gray-700 hover:bg-gray-50"
                                    }`}
                                aria-current={selectedCategory === category.id ? "true" : "false"}
                            >
                                <span>{category.name}</span>
                                <ChevronRight
                                    className={`h-4 w-4 transition-transform ${selectedCategory === category.id ? "text-brand" : "text-gray-400"
                                        }`}
                                />
                            </div>
                        )
                    })}
                </div>
                <Link href="/courses" title="View All Courses" className="mt-3 flex items-center text-brand hover:text-brand font-medium text-sm group" onClick={closeMega}>
                    <span className="nav-link-bold" data-text="View All Courses">View All Courses</span>
                    <ChevronRight className="ml-1 h-4 w-4 group-hover:trangray-x-1 transition-transform" />
                </Link>
            </div>

            {/* Column 2: Courses (the main program is highlighted) */}
            <div className="col-span-12 sm:col-span-4 lg:col-span-5 flex min-h-0 flex-col pr-0 sm:pr-4">
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Courses</h3>
                <div className="grid min-h-0 flex-1 grid-cols-1 content-start gap-0.5 overflow-y-auto pr-2">
                    {mainProgramsFirst(selectedCategoryData?.courses ?? []).map((course, index, list) => {
                        const isHovered = hoveredCourse === course.name;
                        const isMain = isMasterProgram(course);
                        const mainCount = list.filter(isMasterProgram).length;
                        const tracksLabel = mainCount > 0 ? selectedCategoryData?.tracksLabel : undefined;
                        const trackNo = tracksLabel && !isMain ? index - mainCount + 1 : 0;
                        const href = course.slug ? `/${course.slug}` : undefined;
                        const itemClasses = `flex items-start px-3 py-1.5 rounded-lg transition-all duration-200 group ${isMain ? "my-0.5 border border-orange-200 bg-orange-50/70 " : ""}${isHovered ? "bg-orange-50 text-brand" : isMain ? "text-gray-900 hover:text-brand" : "text-gray-700 hover:bg-orange-50 hover:text-brand"
                            }`;

                        const inner = (
                            <>
                                <div className="flex-shrink-0 mt-0.5">
                                    {isMain ? (
                                        <GraduationCap className="h-4 w-4 text-brand" aria-hidden="true" />
                                    ) : trackNo ? (
                                        <span className="grid h-5 w-5 place-items-center rounded-md bg-orange-50 text-[11px] font-bold text-brand" aria-hidden="true">
                                            {trackNo}
                                        </span>
                                    ) : (
                                        <div className="mt-1 ml-1 mr-1">
                                            <div
                                                className={`w-2 h-2 rounded-full transition-transform ${isHovered ? "bg-brand scale-125" : "bg-brand group-hover:scale-125"
                                                    }`}
                                            />
                                        </div>
                                    )}
                                </div>
                                <div className="ml-2">
                                    <p className={`text-sm ${isMain ? "font-semibold" : "font-medium"}`}>{course.name}</p>
                                </div>
                            </>
                        );

                        return (
                            <Fragment key={index}>
                                {trackNo === 1 && (
                                    <p className="mt-3 mb-1 px-3 text-xs font-semibold uppercase tracking-wider text-gray-500">{tracksLabel}</p>
                                )}
                                {href ? (
                                    <Link
                                        href={href}
                                        title={course.name}
                                        onMouseEnter={() => setHoveredCourse(course.name)}
                                        className={itemClasses}
                                        onClick={closeMega}
                                    >
                                        {inner}
                                    </Link>
                                ) : (
                                    <div
                                        onMouseEnter={() => setHoveredCourse(course.name)}
                                        className={itemClasses}
                                        role="button"
                                        tabIndex={0}
                                    >
                                        {inner}
                                    </div>
                                )}
                            </Fragment>
                        );
                    })}
                </div>
            </div>

            {/* Column 3: certifications (two logos side by side) + blurb */}
            <div className="col-span-12 sm:col-span-4 lg:col-span-3 flex min-h-0 flex-col bg-gradient-to-br from-orange-50 to-purple-50 rounded-xl p-4">
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                    {hoveredCourse || hoveredCategory ? "Certifications" : "Governing Bodies"}
                </h3>

                <div className="grid grid-cols-2 gap-3">
                    {[0, 1].map((i) => {
                        const body = rightColumnBodies[i];
                        return (
                            <div
                                key={i + (body?.name || "placeholder")}
                                className="bg-white rounded-lg p-2 hover:shadow-md transition-all duration-200 flex items-center justify-center h-20"
                            >
                                {body ? (
                                    <Image
                                        src={body.logo}
                                        alt={body.name}
                                        className="object-contain h-full w-auto rounded-md"
                                        width={200}
                                        height={80}
                                        priority={false}
                                    />
                                ) : null}
                            </div>
                        );
                    })}
                </div>

                <p className="text-xs leading-5 text-gray-600 mt-3 line-clamp-4">
                    {displayDescription || "Select a category or course to view its description"}
                </p>
                <div className="mt-auto pt-3 border-t border-gray-200">
                    <div className="flex items-center text-xs text-gray-600">
                        <Globe className="h-4 w-4 mr-2 text-brand flex-shrink-0" />
                        <span>Globally Recognized Certifications</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
