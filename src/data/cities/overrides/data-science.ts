// What is different on one city's Data Science page, keyed by city slug.
// A field set here replaces the template's value for that page only; `undefined`
// removes it. `use` picks a shared version from ../variants/data-science.ts.
// Cities with nothing different are not listed.

import type { CityOverrides } from "../types";
import { BUSINESS_INFO } from "@/lib/seo-config";
import { CAMPUS_ADDRESS, PHONE_DISPLAY } from "@/lib/campus-info";

// Shared by the three guide pages (Mira Road, Mumbai, Thane; see ../local-guides.ts).
const GUIDE_CERTIFICATIONS = ["QR-verified CDPL certificates", "Live, trainer-led classes", "Classroom or online, same fee"];
const GUIDE_CTA = {
  title: "Get the syllabus and the next batch date",
  subtitle: "Same fee for classroom and live online, GST included",
  description: "Leave your details and a counsellor will call you back to help you choose the right programme.",
  contactInfo: { phone: PHONE_DISPLAY, email: BUSINESS_INFO.admissionsEmail, address: CAMPUS_ADDRESS },
};

export const dataScienceOverrides: CityOverrides = {
  mumbai: {
    metadata: {
      title: "Data Science Course in Mumbai - Fees & Placement | CDPL",
      description: "Data science course in Mumbai: Python, machine learning and AI. Classroom batches in Mira Road or live online, same fee incl. GST. Compare programmes.",
      keywords: "data scientist course in mumbai, data science colleges in mumbai, data science course in mumbai with placement, top 10 data science institute in mumbai, data science course mumbai, data scientist jobs in mumbai, data science training in mumbai, data analytics courses in mumbai, comprehensive data science course in mumbai",
    },
    heroContent: {
      title: "Data Science Course in Mumbai: Classroom in Mira Road or Live Online",
      subtitle: "Six programmes, from a 20-hour R course to a 255-hour Master Program",
      description: "CDPL's data science course in Mumbai is taught in two ways: in a classroom at our Mira Road campus on the Western Line, or live online in the same batch. Programmes run from a 20-hour R course to a 255-hour Master Program covering Python, machine learning and generative AI. Fees are inclusive of GST and identical in both modes.",
      certifications: GUIDE_CERTIFICATIONS,
      landmarks: undefined,
    },
    ctaContent: GUIDE_CTA,
  },
  "mira-road": {
    metadata: {
      title: "Data Science Course in Mira Road | Classroom – CDPL",
      description: "Learn data science in a classroom opposite Mira Road station (E). Python, machine learning and AI programmes, same fee online or offline. Visit us.",
    },
    heroContent: {
      title: "Data Science Course in Mira Road, Opposite the Station",
      subtitle: "Classroom batches opposite Mira Road station (East), or the same batch live online",
      description: "CDPL runs its data science course in Mira Road from one classroom campus: Office 203 & 204, B-Wing, Shanti Shopping Centre, directly opposite Mira Road station (East). You can learn Python, statistics, machine learning and generative AI in a classroom batch, or join the same batch live online. The fee is the same either way, and it includes GST.",
      certifications: GUIDE_CERTIFICATIONS,
      landmarks: undefined,
    },
    ctaContent: GUIDE_CTA,
    use: { "metadata.keywords": "v3" },
  },
  thane: {
    metadata: {
      title: "Data Science Course in Thane – Online or Mira Road | CDPL",
      description: "Data science course for Thane learners: join live online, or study in our Mira Road classroom via Ghodbunder Road. Same fee either way, incl. GST.",
    },
    heroContent: {
      title: "Data Science Course in Thane: Learn Live Online or at Our Mira Road Classroom",
      subtitle: "CDPL has no Thane centre: here are your two real options",
      description: "If you are looking for a data science course in Thane, here is the honest answer first: CDPL does not have a centre in Thane. Learners from Thane take our course in one of two ways: live online, in the same real-time batch as our classroom students, or in person at our Mira Road campus, reachable from Thane by road via Ghodbunder Road. The fee is the same either way; the syllabus and certificates are too.",
      certifications: GUIDE_CERTIFICATIONS,
      landmarks: undefined,
    },
    ctaContent: GUIDE_CTA,
    use: { "metadata.keywords": "v2" },
  },
};
