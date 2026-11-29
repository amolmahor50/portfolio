import React from "react";

import { SITE_URL, SITE_CONFIG } from "@/lib/seo";
import { PROJECTS } from "@/data/projects";
import { SKILLS } from "@/data/skills";

/**
 * Renders structured JSON-LD Schema Markup (Person, WebSite, ItemList)
 * for Search Engines (SEO) and AI Search / Generative Engines (AEO, GEO, LLMO).
 */
const JsonLd = () => {
    const personSchema = {
        "@context": "https://schema.org",
        "@type": "Person",
        name: SITE_CONFIG.name,
        url: SITE_URL,
        image: `${SITE_URL}${SITE_CONFIG.image}`,
        email: `mailto:${SITE_CONFIG.email}`,
        jobTitle: "Full Stack Developer",
        worksFor: {
            "@type": "Organization",
            name: "Strelema",
        },
        alumniOf: {
            "@type": "CollegeOrUniversity",
            name: "Dr. Babasaheb Ambedkar Marathwada University",
        },
        address: {
            "@type": "PostalAddress",
            addressRegion: "Maharashtra",
            addressCountry: "IN",
        },
        sameAs: [SITE_CONFIG.github, SITE_CONFIG.linkedin],
        knowsAbout: SKILLS.map((s) => s.name),
    };

    const websiteSchema = {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: `${SITE_CONFIG.name} Portfolio`,
        url: SITE_URL,
        description: SITE_CONFIG.description,
        author: {
            "@type": "Person",
            name: SITE_CONFIG.name,
        },
    };

    const projectsSchema = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Featured Software Projects by Amol Mahor",
        itemListElement: PROJECTS.slice(0, 6).map((project, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
                "@type": "CreativeWork",
                name: project.title,
                description: project.description,
                url: project.live && project.live !== "#" ? project.live : SITE_URL,
                author: {
                    "@type": "Person",
                    name: SITE_CONFIG.name,
                },
            },
        })),
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(projectsSchema) }}
            />
        </>
    );
};

export default JsonLd;
