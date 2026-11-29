import React from "react";
import { GraduationCap, Award, ExternalLink } from "lucide-react";

import Headline from "@/components/shared/Headline";
import { EDUCATION } from "@/data/education";
import { CERTIFICATIONS } from "@/data/certifications";

const EducationSection = () => {
    return (
        <div className="space-y-10 md:space-y-12">
            <Headline
                titleAs="h2"
                title="Education &"
                highlight="Certifications"
                subtitle="Academic background and verified technical credentials."
            />

            <div className="flex flex-col gap-12">
                <div className="space-y-5">
                    <div className="flex items-center space-x-3 border-b border-gray-200/80 pb-3.5">
                        <div className="p-2 bg-primary/10 border border-primary/20 text-primary rounded-none">
                            <GraduationCap size={20} />
                        </div>
                        <h3 className="text-lg md:text-xl font-bold tracking-tight text-gray-900">
                            Education
                        </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {EDUCATION.map((edu) => (
                            <div
                                key={edu.id}
                                className="group relative bg-white border border-gray-200/90 p-5 md:p-6 shadow-xs hover:shadow-lg hover:border-primary/40 hover:-translate-y-0.5 transition-all duration-300 overflow-hidden"
                            >
                                <div className="absolute left-0 top-0 bottom-0 w-1 bg-linear-to-b from-primary via-secondary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                <div className="flex items-start justify-between gap-4">
                                    <div className="space-y-1.5">
                                        <h4 className="text-base md:text-lg font-bold text-gray-900 group-hover:text-primary transition-colors">
                                            {edu.degree}
                                        </h4>
                                        <p className="text-sm text-gray-500">{edu.institute}</p>
                                    </div>
                                    <span className="shrink-0 px-2.5 py-1 bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase">
                                        {edu.year}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="space-y-5">
                    <div className="flex items-center space-x-3 border-b border-gray-200/80 pb-3.5">
                        <div className="p-2 bg-primary/10 border border-primary/20 text-primary rounded-none">
                            <Award size={20} />
                        </div>
                        <h3 className="text-lg md:text-xl font-bold tracking-tight text-gray-900">
                            Certifications
                        </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {CERTIFICATIONS.map((cert) => (
                            <div
                                key={cert.id}
                                className="group relative bg-white border border-gray-200/90 p-5 md:p-6 shadow-xs hover:shadow-lg hover:border-primary/40 hover:-translate-y-0.5 transition-all duration-300 overflow-hidden"
                            >
                                <div className="absolute left-0 top-0 bottom-0 w-1 bg-linear-to-b from-primary via-secondary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                <div className="flex items-start justify-between gap-4">
                                    <div className="space-y-1.5">
                                        <h4 className="text-base md:text-lg font-bold text-gray-900 group-hover:text-primary transition-colors">
                                            {cert.title}
                                        </h4>
                                        <p className="text-sm text-gray-500">{cert.org}</p>
                                        {cert.credentialUrl && (
                                            <a
                                                href={cert.credentialUrl}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="inline-flex items-center gap-1 pt-1 text-xs font-semibold text-primary hover:underline"
                                            >
                                                <span>View Credential</span>
                                                <ExternalLink size={12} />
                                            </a>
                                        )}
                                    </div>
                                    <span className="shrink-0 px-2.5 py-1 bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase">
                                        {cert.year}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EducationSection;
