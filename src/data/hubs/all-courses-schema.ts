import { generateCourseListHubSchema } from "@/lib/schema-generators";
import { ALL_COURSES_SEO, allCoursesPage } from "@/data/hubs/all-courses";
import { cardItems, HUB_PAGES } from "@/data/hubs/hub-pages";

/** JSON-LD of /courses: the courses exactly as the page's cards list them. */
export const allCoursesSchemas = () => {
  const items = Object.values(HUB_PAGES).flatMap(({ hub }) => cardItems(hub));
  return generateCourseListHubSchema(
    {
      name: `${ALL_COURSES_SEO.title} | CDPL`,
      description: ALL_COURSES_SEO.description,
      url: "/courses",
      listName: "All Courses at CDPL",
      courses: items.filter((c, i) => items.findIndex((o) => o.name === c.name) === i),
    },
    allCoursesPage.faq.items.map(({ question, answer }) => ({ question, answer })),
    [
      { name: "Home", url: "/" },
      { name: "Courses", url: "/courses" },
    ],
  );
};
