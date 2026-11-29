"use client";

import React, { useRef } from "react";
import { ExternalLink, Github, ChevronLeft, ChevronRight } from "lucide-react";

import Headline from "@/components/shared/Headline";
import { PROJECTS } from "@/data/projects";

const ProjectsSection = () => {
    const scrollRef = useRef(null);

    const handleScroll = (direction) => {
        if (!scrollRef.current) return;
        const container = scrollRef.current;
        const firstCard = container.firstElementChild;
        const step = firstCard ? firstCard.getBoundingClientRect().width + 24 : 380;
        container.scrollBy({
            left: direction === "next" ? step : -step,
            behavior: "smooth",
        });
    };

    return (
        <div className="space-y-10 md:space-y-12">
            <Headline
                titleAs="h2"
                title="Featured"
                highlight="Projects"
                subtitle="Production platforms, enterprise admin dashboards, and full-stack web applications I've architected and shipped."
            />

            <div className="space-y-6">
                <div
                    ref={scrollRef}
                    className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 md:pb-2 md:scrollbar-none md:[&::-webkit-scrollbar]:hidden"
                >
                    {PROJECTS.map((project) => (
                        <div
                            key={project.id}
                            className="w-[88%] sm:w-[75%] md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] shrink-0 snap-start group relative bg-card text-card-foreground rounded-none p-6 md:p-8 border border-gray-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                        >
                            <div>
                                <h3 className="md:text-xl text-lg font-semibold tracking-tight mb-2 text-foreground group-hover:text-primary transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-gray-500 text-base line-clamp-4 mb-4">
                                    {project.description}
                                </p>
                            </div>

                            {(project.github && project.github !== "#") ||
                            (project.live && project.live !== "#") ? (
                                <div className="flex justify-end items-center border-t border-border/50 pt-3">
                                    <div className="flex space-x-2 text-muted-foreground">
                                        {project.github && project.github !== "#" && (
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="p-2 hover:bg-muted hover:text-foreground transition-colors"
                                                title="View GitHub Repository"
                                            >
                                                <Github size={18} />
                                            </a>
                                        )}
                                        {project.live && project.live !== "#" && (
                                            <a
                                                href={project.live}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="p-2 hover:bg-muted hover:text-primary transition-colors"
                                                title="Open Live Preview"
                                            >
                                                <ExternalLink size={18} />
                                            </a>
                                        )}
                                    </div>
                                </div>
                            ) : null}
                        </div>
                    ))}
                </div>

                {PROJECTS.length > 1 && (
                    <div className="hidden md:flex items-center justify-center gap-3">
                        <button
                            type="button"
                            onClick={() => handleScroll("prev")}
                            aria-label="Previous project"
                            className="w-10 h-10 bg-white border border-gray-200 text-gray-600 hover:text-primary hover:border-primary/50 hover:bg-primary/5 flex items-center justify-center transition-colors cursor-pointer"
                        >
                            <ChevronLeft size={20} />
                        </button>
                        <button
                            type="button"
                            onClick={() => handleScroll("next")}
                            aria-label="Next project"
                            className="w-10 h-10 bg-white border border-gray-200 text-gray-600 hover:text-primary hover:border-primary/50 hover:bg-primary/5 flex items-center justify-center transition-colors cursor-pointer"
                        >
                            <ChevronRight size={20} />
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProjectsSection;
