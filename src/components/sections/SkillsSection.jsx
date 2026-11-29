import React from "react";

import Headline from "@/components/shared/Headline";
import { SKILLS } from "@/data/skills";

const getSkillLogo = (id = "") => {
    switch (id) {
        case "react":
        case "react-native":
            return (
                <svg
                    viewBox="0 0 24 24"
                    className="w-7 h-7 text-[#61DAFB]"
                    fill="none"
                    aria-hidden="true"
                >
                    <circle cx="12" cy="12" r="2.2" fill="currentColor" />
                    <ellipse
                        cx="12"
                        cy="12"
                        rx="10"
                        ry="4.2"
                        stroke="currentColor"
                        strokeWidth="1.5"
                    />
                    <ellipse
                        cx="12"
                        cy="12"
                        rx="10"
                        ry="4.2"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        transform="rotate(60 12 12)"
                    />
                    <ellipse
                        cx="12"
                        cy="12"
                        rx="10"
                        ry="4.2"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        transform="rotate(120 12 12)"
                    />
                </svg>
            );

        case "nextjs":
            return (
                <svg
                    viewBox="0 0 24 24"
                    className="w-7 h-7 text-gray-900"
                    fill="none"
                    aria-hidden="true"
                >
                    <circle cx="12" cy="12" r="10" fill="currentColor" />
                    <path
                        d="M8.5 16V8L16.5 18M15.5 8V13"
                        stroke="#ffffff"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            );

        case "javascript":
            return (
                <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" aria-hidden="true">
                    <rect x="2" y="2" width="20" height="20" rx="3" fill="#F7DF1E" />
                    <path
                        d="M11 10.5V16C11 17.2 10.3 17.8 9.2 17.8C8.4 17.8 7.9 17.4 7.6 16.8M17.2 11.5C16.9 10.9 16.2 10.5 15.3 10.5C14.1 10.5 13.4 11.2 13.4 12.1C13.4 13.1 14.1 13.5 15.3 13.9C16.5 14.3 17.4 14.7 17.4 16C17.4 17.1 16.5 17.8 15.1 17.8C13.9 17.8 13.1 17.2 12.7 16.4"
                        stroke="#111827"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            );

        case "nodejs":
            return (
                <svg
                    viewBox="0 0 24 24"
                    className="w-7 h-7 text-[#339933]"
                    fill="none"
                    aria-hidden="true"
                >
                    <path
                        d="M12 2.2L20.5 7.1V16.9L12 21.8L3.5 16.9V7.1L12 2.2Z"
                        fill="currentColor"
                    />
                    <path
                        d="M9.2 14.8V9.2L14.8 14.8V9.2"
                        stroke="#ffffff"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            );

        case "express":
            return (
                <svg
                    viewBox="0 0 24 24"
                    className="w-7 h-7 text-gray-800"
                    fill="none"
                    aria-hidden="true"
                >
                    <rect
                        x="2"
                        y="4"
                        width="20"
                        height="16"
                        rx="3"
                        stroke="currentColor"
                        strokeWidth="1.6"
                    />
                    <path
                        d="M6.5 9.5H10.5M6.5 12H9.8M6.5 14.5H10.5M13 9.5L17.5 14.5M17.5 9.5L13 14.5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            );

        case "postgresql":
            return (
                <svg
                    viewBox="0 0 24 24"
                    className="w-7 h-7 text-[#336791]"
                    fill="none"
                    aria-hidden="true"
                >
                    <ellipse cx="12" cy="6.5" rx="7.5" ry="3.2" fill="currentColor" />
                    <path
                        d="M4.5 6.5V17.5C4.5 19.3 7.86 20.7 12 20.7C16.14 20.7 19.5 19.3 19.5 17.5V6.5"
                        stroke="currentColor"
                        strokeWidth="1.8"
                    />
                    <path
                        d="M4.5 12C4.5 13.8 7.86 15.2 12 15.2C16.14 15.2 19.5 13.8 19.5 12"
                        stroke="currentColor"
                        strokeWidth="1.8"
                    />
                </svg>
            );

        case "mongodb":
            return (
                <svg
                    viewBox="0 0 24 24"
                    className="w-7 h-7 text-[#47A248]"
                    fill="none"
                    aria-hidden="true"
                >
                    <path
                        d="M12 2.2C12 2.2 17.2 7.4 17.2 13C17.2 16.9 14.6 19.6 12 21.5C9.4 19.6 6.8 16.9 6.8 13C6.8 7.4 12 2.2 12 2.2Z"
                        fill="currentColor"
                    />
                    <path d="M12 7.5V22" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
            );

        case "tailwind":
            return (
                <svg
                    viewBox="0 0 24 24"
                    className="w-7 h-7 text-[#06B6D4]"
                    fill="currentColor"
                    aria-hidden="true"
                >
                    <path d="M12 6C9.33 6 7.67 7.33 7 10C8 8.67 9.17 8.17 10.5 8.5C11.26 8.69 11.8 9.24 12.4 9.85C13.38 10.84 14.5 12 17 12C19.67 12 21.33 10.67 22 8C21 9.33 19.83 9.83 18.5 9.5C17.74 9.31 17.2 8.76 16.6 8.15C15.62 7.16 14.5 6 12 6ZM7 12C4.33 12 2.67 13.33 2 16C3 14.67 4.17 14.17 5.5 14.5C6.26 14.69 6.8 15.24 7.4 15.85C8.38 16.84 9.5 18 12 18C14.67 18 16.33 16.67 17 14C16 15.33 14.83 15.83 13.5 15.5C12.74 15.31 12.2 14.76 11.6 14.15C10.62 13.16 9.5 12 7 12Z" />
                </svg>
            );

        case "redux":
            return (
                <svg
                    viewBox="0 0 24 24"
                    className="w-7 h-7 text-[#764ABC]"
                    fill="none"
                    aria-hidden="true"
                >
                    <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.6" />
                    <circle cx="9.2" cy="14.5" r="1.6" fill="currentColor" />
                    <circle cx="15.2" cy="14" r="1.6" fill="currentColor" />
                    <circle cx="11.8" cy="8.2" r="1.6" fill="currentColor" />
                    <path
                        d="M9.5 13.5C9.5 10.5 13 9 14.8 12.8"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                    />
                </svg>
            );

        case "socketio":
            return (
                <svg
                    viewBox="0 0 24 24"
                    className="w-7 h-7 text-gray-900"
                    fill="none"
                    aria-hidden="true"
                >
                    <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.8" />
                    <path
                        d="M13 6.5L8.5 12.5H12L11 17.5L15.5 11.5H12L13 6.5Z"
                        fill="currentColor"
                    />
                </svg>
            );

        case "jwt-auth":
            return (
                <svg
                    viewBox="0 0 24 24"
                    className="w-7 h-7 text-[#D63AFF]"
                    fill="none"
                    aria-hidden="true"
                >
                    <circle cx="12" cy="12" r="9.5" fill="#111827" />
                    <path
                        d="M12 5.5V18.5M6.4 8.75L17.6 15.25M17.6 8.75L6.4 15.25"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                    />
                </svg>
            );

        case "rbac":
            return (
                <svg
                    viewBox="0 0 24 24"
                    className="w-7 h-7 text-[#128C7E]"
                    fill="none"
                    aria-hidden="true"
                >
                    <path
                        d="M12 2.5L19.5 5.8V11.5C19.5 16.2 16.3 20.1 12 21.5C7.7 20.1 4.5 16.2 4.5 11.5V5.8L12 2.5Z"
                        fill="currentColor"
                    />
                    <path
                        d="M9 12L11 14L15 10"
                        stroke="#ffffff"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            );

        case "html-css":
            return (
                <svg
                    viewBox="0 0 24 24"
                    className="w-7 h-7 text-[#E34F26]"
                    fill="none"
                    aria-hidden="true"
                >
                    <path d="M4 3L5.6 19.2L12 21L18.4 19.2L20 3H4Z" fill="currentColor" />
                    <path
                        d="M8.5 8H15.5M8.8 12H15.2L14.7 16L12 16.8L9.3 16"
                        stroke="#ffffff"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            );

        case "shadcn":
            return (
                <svg
                    viewBox="0 0 24 24"
                    className="w-7 h-7 text-gray-900"
                    fill="none"
                    aria-hidden="true"
                >
                    <rect x="3" y="3" width="18" height="18" rx="4" fill="currentColor" />
                    <path
                        d="M15.5 8.5L8.5 15.5M16.5 12.5L12.5 16.5"
                        stroke="#ffffff"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                    />
                </svg>
            );

        case "framer":
            return (
                <svg
                    viewBox="0 0 24 24"
                    className="w-7 h-7 text-[#0055FF]"
                    fill="currentColor"
                    aria-hidden="true"
                >
                    <path d="M5 3H19V9H12L5 3ZM5 9H12L19 15H5V9ZM5 15H12V21L5 15Z" />
                </svg>
            );

        case "firebase":
            return (
                <svg
                    viewBox="0 0 24 24"
                    className="w-7 h-7 text-[#FFCA28]"
                    fill="none"
                    aria-hidden="true"
                >
                    <path
                        d="M5.5 18.5L7.5 4.2L11.6 11.2L14.8 7.4L18.5 18.5L12 21.5L5.5 18.5Z"
                        fill="currentColor"
                        stroke="#F57C00"
                        strokeWidth="1.2"
                        strokeLinejoin="round"
                    />
                </svg>
            );

        case "git":
            return (
                <svg
                    viewBox="0 0 24 24"
                    className="w-7 h-7 text-[#F05032]"
                    fill="none"
                    aria-hidden="true"
                >
                    <rect
                        x="12"
                        y="2"
                        width="14.14"
                        height="14.14"
                        rx="2"
                        transform="rotate(45 12 2)"
                        fill="currentColor"
                    />
                    <circle cx="12" cy="9" r="1.4" fill="#ffffff" />
                    <circle cx="12" cy="15" r="1.4" fill="#ffffff" />
                    <circle cx="15.5" cy="12" r="1.4" fill="#ffffff" />
                    <path d="M12 10.4V13.6M12.9 10L14.6 11.2" stroke="#ffffff" strokeWidth="1.4" />
                </svg>
            );

        case "postman":
            return (
                <svg
                    viewBox="0 0 24 24"
                    className="w-7 h-7 text-[#FF6C37]"
                    fill="none"
                    aria-hidden="true"
                >
                    <circle cx="12" cy="12" r="9.5" fill="currentColor" />
                    <path
                        d="M8.5 15.5L15.5 8.5M15.5 8.5H11M15.5 8.5V13"
                        stroke="#ffffff"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            );

        case "cloud-deploy":
            return (
                <svg
                    viewBox="0 0 24 24"
                    className="w-7 h-7 text-[#2496ED]"
                    fill="currentColor"
                    aria-hidden="true"
                >
                    <path d="M6.5 18H17.8C19.8 18 21.5 16.4 21.5 14.4C21.5 12.6 20.1 11.1 18.4 10.9C17.8 7.8 15.1 5.5 11.8 5.5C8.8 5.5 6.3 7.5 5.5 10.2C3.5 10.6 2 12.3 2 14.4C2 16.4 4 18 6.5 18Z" />
                </svg>
            );

        default:
            return (
                <svg
                    viewBox="0 0 24 24"
                    className="w-7 h-7 text-primary"
                    fill="none"
                    aria-hidden="true"
                >
                    <rect x="3" y="4" width="18" height="16" rx="3" fill="currentColor" />
                    <path
                        d="M9 9.5L6.5 12L9 14.5M15 9.5L17.5 12L15 14.5M13 8.5L11 15.5"
                        stroke="#ffffff"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            );
    }
};

const SkillsSection = () => {
    return (
        <div className="space-y-10 md:space-y-12">
            <Headline
                titleAs="h2"
                title="Technical"
                highlight="Skills"
                subtitle="Core technologies I use to build scalable full-stack applications."
            />

            <div className="bg-white border border-gray-200 shadow-xs overflow-hidden">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 -mr-px -mb-px">
                    {SKILLS.map((skill) => (
                        <div
                            key={skill.id}
                            className="group p-5 md:p-6 border-r border-b border-gray-200 flex flex-col items-center justify-center text-center gap-3 hover:bg-gray-50/70 transition-colors"
                        >
                            <div className="group-hover:scale-110 transition-transform duration-200">
                                {getSkillLogo(skill.id)}
                            </div>
                            <span className="text-sm md:text-base font-semibold text-gray-900 group-hover:text-primary transition-colors">
                                {skill.name}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SkillsSection;
