import React from "react";
import { FaqSection as SiteFaqSection } from "@/components/ui/FaqSection";
import { Heading } from "@/components/ui/Rich";

interface FaqItem {
  question: string;
  answer: string;
}

interface FAQSectionProps {
  data: {
    faqsContent: { title: string; subtitle: string; faqs: FaqItem[] };
    localizedFaqs?: FaqItem[];
  };
}

/** City-page FAQ on the site's shared FAQ accordion. */
const FaqSection: React.FC<FAQSectionProps> = ({ data }) => {
  // ⚠️ SEO FIX (April 2026): localized FAQs come first when present, so city
  // pages are not near-duplicates of each other.
  const items = data.localizedFaqs || data.faqsContent.faqs;

  return (
    <SiteFaqSection
      id="faqs"
      className="scroll-mt-32 bg-white"
      eyebrow="Questions & Answers"
      title={<Heading text={data.faqsContent.title} />}
      subtitle={data.faqsContent.subtitle}
      items={items}
    />
  );
};

export default FaqSection;
