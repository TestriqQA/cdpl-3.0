// What is different on one city's Artificial Intelligence page, keyed by city slug.
// A field set here replaces the template's value for that page only; `undefined`
// removes it. `use` picks a shared version from ../variants/artificial-intelligence.ts.
// Cities with nothing different are not listed.

import type { CityOverrides } from "../types";
import { CAMPUS_ADDRESS } from "@/lib/campus-info";

export const artificialIntelligenceOverrides: CityOverrides = {
  mumbai: { use: { heroImage: "v2", "metadata.keywords": "v2", "heroContent.landmarks": "v2" } },
  thane: {
    location: "Thane Station, Mumbai",
    metadata: {
      title: "Artificial Intelligence Course in Thane | Comprehensive AI Training",
      description: "Join the comprehensive Artificial Intelligence course in Thane Station, Mumbai. Learn Machine Learning, Deep Learning, NLP, and more from industry experts. placement assistance in Thane.",
    },
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Artificial Intelligence", href: "/courses/artificial-intelligence-courses" },
      { label: "Thane Station", href: "/artificial-intelligence-course-in-thane" },
    ],
    whyChooseContent: { title: "Why Choose Our AI Course in Thane?" },
    faqsContent: {
      faqs: [
        {
          question: "Is this AI course suitable for beginners in Thane?",
          answer: "Yes, our curriculum starts with Python fundamentals and gradually moves to advanced AI and Deep Learning concepts.",
        },
        {
          question: "What is the placement record for AI graduates in this program?",
          answer: "Our graduates work at leading companies in {location_name} and across India.",
        },
        {
          question: "What are the prerequisites for the Artificial Intelligence course?",
          answer: "A basic understanding of mathematics and a strong desire to learn are the only prerequisites. No prior coding experience is required.",
        },
      ],
    },
    ctaContent: {
      contactInfo: {
        phone: "+91 84889 88984",
        email: "contact@cinutedigital.com",
        address: CAMPUS_ADDRESS,
      },
    },
  },
};
