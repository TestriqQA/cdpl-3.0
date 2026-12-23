// What is different on one city's Digital Marketing page, keyed by city slug.
// A field set here replaces the template's value for that page only; `undefined`
// removes it.
// Cities with nothing different are not listed.

import type { CityOverrides } from "../types";

export const digitalMarketingOverrides: CityOverrides = {
  mumbai: {
    metadata: {
      title: "Comprehensive Digital Marketing Courses in Mumbai | Placement",
      description: "Join the Comprehensive Digital Marketing Courses in Mumbai at Cinute Digital. Master SEO, PPC, Google Ads & Social Media. Job Placement for Freshers & Professionals.",
      keywords: "digital marketing courses in mumbai, google ads course mumbai, seo course in mumbai, social marketing course mumbai, comprehensive marketing courses in india, digital marketing course fees in mumbai",
    },
    courseDetails: { price: "₹35,000", discountedPrice: "₹24,999" },
    heroContent: {
      title: "Digital Marketing Courses in Mumbai",
      subtitle: "Master SEO, PPC, and Social Media Marketing",
      description: "Looking for the **comprehensive digital marketing courses in Mumbai** with placement? Fast-track your career with Cinute Digital's comprehensive training. We specialize in **SEO, Google Ads, Content Marketing, and Social Media Marketing**, ensuring you gain practical, job-ready skills. Whether you are a student exploring **marketing courses in India** or a professional upskilling in **search engine optimization course in Mumbai**, our program is tailored for you. Join successful alumni who have launched careers in top agencies and firms. With **affordable fees** and dedicated **placement support**, we are the leading choice for **digital marketing course Mumbai** aspirants.",
      certifications: ["Google Ads & Analytics Certified", "Meta Marketing Associate", "ISTQB & Industry-Recognized"],
      stats: [
        {
          number: "{studentsPlaced}",
          label: "Placements Achieved",
          description: "Successfully placed in top agencies",
        },
        {
          number: "{rating}",
          label: "Student Rating",
          description: "Based on {reviews} Google reviews",
        },
        { number: "90+", label: "Real-World Projects", description: "Hands-on industry experience" },
        { number: "24/7", label: "Mentor Support", description: "Job-outcome focused mentorship" },
      ],
      landmarks: ["Bandra-Worli Sea Link", "Gateway of India", "Marine Drive", "Thane Viviana Mall"],
    },
    courseOverviewContent: {
      title: "Digital Marketing Syllabus & Modules",
      description: "Our Mumbai-centric curriculum covers the entire digital landscape. From **SEO classes in Mumbai** to advanced **PPC course Mumbai** strategies, we prepare you for high-paying roles found in **digital marketing jobs in Mumbai**.",
      subtitle: "Program Modules",
    },
    projectsContent: {
      description: "Execute real campaigns. From running **Facebook Ads** for a **fitness trainer course in Mumbai** to optimizing a **teacher training course in Mumbai** website, you gain real experience.",
    },
  },
};
