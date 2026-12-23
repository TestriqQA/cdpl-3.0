import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import AllCoursesPage from "@/components/category-hub/AllCoursesPage";
import { allCoursesSchemas } from "@/data/hubs/all-courses-schema";
import { ALL_COURSES_SEO } from "@/data/hubs/all-courses";
import { generateStaticPageMetadata } from "@/lib/metadata-generator";

export const metadata: Metadata = generateStaticPageMetadata({ ...ALL_COURSES_SEO, url: "/courses" });

export default function CoursesPage() {
  return (
    <>
      {allCoursesSchemas().map((schema, i) => (
        <JsonLd key={i} id={`courses-schema-${i}`} schema={schema} />
      ))}
      <AllCoursesPage />
    </>
  );
}
