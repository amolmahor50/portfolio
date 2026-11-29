import React from "react";
import { Briefcase } from "lucide-react";

import Headline from "@/components/shared/Headline";
import { EXPERIENCES } from "@/data/experiences";

const ExperienceSection = () => {
    return (
        <div className="space-y-10 md:space-y-12">
            <Headline
                titleAs="h2"
                title="Professional"
                highlight="Journey"
                subtitle="Production engineering roles delivering enterprise platforms, scalable APIs, and modern user interfaces."
            />

            <div className="relative pb-4">
                <div className="absolute left-3 md:left-1/2 top-0 bottom-0 w-0.5 md:-translate-x-1/2 bg-linear-to-b from-primary/50 via-secondary/40 to-transparent" />

                <div className="space-y-8 md:space-y-12 max-w-3xl mx-auto">
                    {EXPERIENCES.map((exp, i) => {
                        const isLeft = i % 2 === 0;
                        return (
                            <div
                                key={exp.id}
                                className="relative pl-10 md:pl-0 md:grid md:grid-cols-2 md:gap-12 items-center group"
                            >
                                <span className="absolute left-3 md:left-1/2 -translate-x-1/2 top-6 w-4 h-4 bg-white border-2 border-primary shadow-[0_0_12px_rgba(18,140,126,0.45)] rotate-45 z-10 transition-transform duration-300 group-hover:scale-125 group-hover:bg-primary" />

                                <div
                                    className={
                                        isLeft ? "md:col-start-1 md:pr-4" : "md:col-start-2 md:pl-4"
                                    }
                                >
                                    <div className="bg-white border border-gray-200/90 rounded-none p-6 md:p-7 shadow-xs hover:shadow-xl hover:border-primary/40 transition-all duration-300 relative overflow-hidden">
                                        <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-primary via-secondary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                        <div className="flex flex-wrap justify-end italic gap-2 mb-3 text-primary text-xs font-semibold uppercase">
                                            {exp.period}
                                        </div>

                                        <h3 className="text-lg md:text-xl font-bold tracking-tight text-gray-900 group-hover:text-primary transition-colors mb-1">
                                            {exp.role}
                                        </h3>

                                        <p className="text-sm md:text-base font-semibold text-primary">
                                            {exp.company}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default ExperienceSection;
