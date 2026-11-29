import React from "react";
import { Github, Linkedin, Mail } from "lucide-react";

import PageLayout from "@/components/shared/PageLayout";

const Footer = () => {
    const socialPaths = [
        { icon: <Github size={18} />, path: "https://github.com/amolmahor50", label: "GitHub" },
        {
            icon: <Linkedin size={18} />,
            path: "https://linkedin.com/in/amol-mahor-a57a87202",
            label: "LinkedIn",
        },
        { icon: <Mail size={18} />, path: "mailto:amolmahor50@gmail.com", label: "Email" },
    ];

    return (
        <footer className="w-full bg-white border-t border-gray-200/80 py-8 px-4 md:px-8">
            <PageLayout className="space-y-6">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-center sm:text-left space-y-1">
                        <a
                            href="#home"
                            className="inline-block text-xl font-extrabold bg-linear-to-r from-primary via-secondary to-accent bg-clip-text text-transparent tracking-tight"
                        >
                            Amol Mahor
                        </a>
                        <p className="text-sm text-gray-500">
                            Full Stack Developer • React.js, Node.js &amp; PostgreSQL
                        </p>
                    </div>

                    <div className="flex items-center space-x-2.5">
                        {socialPaths.map((item, idx) => (
                            <a
                                key={idx}
                                href={item.path}
                                target={item.path.startsWith("mailto:") ? undefined : "_blank"}
                                rel={item.path.startsWith("mailto:") ? undefined : "noreferrer"}
                                aria-label={item.label}
                                title={item.label}
                                className="w-10 h-10 rounded-none bg-gray-50 flex items-center justify-center text-gray-500 hover:text-primary hover:bg-primary/10 border border-gray-200/60 transition-all duration-300"
                            >
                                {item.icon}
                            </a>
                        ))}
                    </div>
                </div>

                <div className="pt-5 border-t border-gray-200/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm text-gray-500 text-center sm:text-left">
                    <p>© {new Date().getFullYear()} Amol Mahor. All rights reserved.</p>
                    <p>Maharashtra, India • Open to Full-Time Roles</p>
                </div>
            </PageLayout>
        </footer>
    );
};

export default Footer;
