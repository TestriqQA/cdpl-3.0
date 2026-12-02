// =============================
// components/our-team/JsonLdOrganization.tsx
// =============================
import type { TeamMember } from "./types";
import { SITE_CONFIG, SOCIAL_PROFILES } from "@/lib/seo-config";


export default function JsonLdOrganization({ data }: { data: TeamMember[] }) {
    const org = {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: SITE_CONFIG.name,
        url: "https://cinutedigital.com/",
        logo: "https://cinutedigital.com/logo.png",
        sameAs: [SOCIAL_PROFILES.linkedin, SOCIAL_PROFILES.facebook, SOCIAL_PROFILES.instagram],
        employee: data.map((m) => ({
            "@type": "Person",
            name: m.name,
            jobTitle: m.title,
            worksFor: SITE_CONFIG.name,
            url: m.linkedin ?? "https://cinutedigital.com/mentors/",
        })),
    } as const;


    return (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
    );
}
