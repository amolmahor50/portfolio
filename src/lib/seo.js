export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://amolmahor.dev";

export const SITE_CONFIG = {
    name: "Amol Mahor",
    title: "Amol Mahor | Full Stack Developer (React.js, Node.js, Next.js, PostgreSQL)",
    description:
        "Full Stack Developer with 2+ years of production experience building scalable enterprise platforms like SuperLeader, PollPandit, and HRMS dashboards using React.js, Next.js, Node.js, and PostgreSQL.",
    email: "amolmahor50@gmail.com",
    location: "Maharashtra, India",
    github: "https://github.com/amolmahor50",
    linkedin: "https://linkedin.com/in/amol-mahor-a57a87202",
    image: "/amol-mahor.png",
};

export const baseMetadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: SITE_CONFIG.title,
        template: `%s | ${SITE_CONFIG.name}`,
    },
    description: SITE_CONFIG.description,
    keywords: [
        "Amol Mahor",
        "Full Stack Developer",
        "React.js Developer",
        "Next.js Developer",
        "Node.js Developer",
        "PostgreSQL Developer",
        "MERN Stack Developer",
        "Frontend Engineer",
        "Web Developer Maharashtra India",
        "SuperLeader",
        "PollPandit",
    ],
    authors: [{ name: SITE_CONFIG.name, url: SITE_URL }],
    creator: SITE_CONFIG.name,
    publisher: SITE_CONFIG.name,
    alternates: {
        canonical: "/",
    },
    openGraph: {
        type: "website",
        locale: "en_IN",
        url: SITE_URL,
        siteName: `${SITE_CONFIG.name} Portfolio`,
        title: SITE_CONFIG.title,
        description: SITE_CONFIG.description,
        images: [
            {
                url: SITE_CONFIG.image,
                width: 800,
                height: 800,
                alt: "Amol Mahor - Full Stack Developer",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: SITE_CONFIG.title,
        description: SITE_CONFIG.description,
        images: [SITE_CONFIG.image],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
    icons: {
        icon: "/developer.svg",
    },
};
