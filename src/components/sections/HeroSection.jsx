"use client";

import React from "react";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
    return (
        <section className="relative flex items-center overflow-hidden w-full py-6 md:py-16">
            {/* AMBIENT BACKGROUND GLOW */}
            <div className="absolute inset-0 -z-10 pointer-events-none">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-112.5 bg-linear-to-b from-primary/20 via-secondary/10 to-transparent blur-[120px] rounded-full" />
                <div className="absolute top-1/3 -left-10 w-96 h-96 bg-primary/15 blur-[130px] rounded-full" />
                <div className="absolute top-1/3 -right-10 w-96 h-96 bg-secondary/15 blur-[140px] rounded-full" />
            </div>

            <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                {/* LEFT CONTENT */}
                <div className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start space-y-6">
                    {/* AVAILABILITY BADGE */}
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs sm:text-sm font-semibold">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span>Open to Full-Stack &amp; Frontend Engineering Roles</span>
                    </div>

                    {/* HERO TITLE */}
                    <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 leading-[1.15]">
                        Building Scalable{" "}
                        <span className="bg-linear-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                            Full-Stack Platforms
                        </span>{" "}
                        &amp; Modern Web Experiences
                    </h1>

                    {/* HERO SUBTITLE */}
                    <p className="text-base md:text-lg text-gray-600 leading-relaxed font-normal max-w-2xl">
                        Full Stack Developer with 2+ years of production experience building
                        enterprise platforms like SuperLeader, PollPandit, and HRMS dashboards with
                        React.js, Node.js, PostgreSQL, and Socket.io.
                    </p>

                    {/* ACTION BUTTON */}
                    <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 md:gap-4 pt-1 w-full sm:w-auto">
                        <Button
                            size="lg"
                            className="sm:w-fit w-full"
                            onClick={() =>
                                document
                                    .getElementById("projects")
                                    ?.scrollIntoView({ behavior: "smooth" })
                            }
                        >
                            <span>View Featured Work</span>
                            <ArrowRight size={18} />
                        </Button>
                    </div>

                    {/* QUICK PROFILE LINKS */}
                    <div className="flex items-center justify-center lg:justify-start gap-4 pt-1 text-sm font-medium text-gray-600">
                        <a
                            href="https://github.com/amolmahor50"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 hover:text-primary transition-colors"
                        >
                            <Github size={16} />
                            <span>GitHub</span>
                        </a>
                        <span className="text-gray-300">•</span>
                        <a
                            href="https://linkedin.com/in/amol-mahor-a57a87202"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 hover:text-primary transition-colors"
                        >
                            <Linkedin size={16} />
                            <span>LinkedIn</span>
                        </a>
                        <span className="text-gray-300">•</span>
                        <a
                            href="mailto:amolmahor50@gmail.com"
                            className="inline-flex items-center gap-1.5 hover:text-primary transition-colors"
                        >
                            <Mail size={16} />
                            <span>Email</span>
                        </a>
                    </div>
                </div>

                {/* RIGHT PROFILE IMAGE */}
                <div className="lg:col-span-5 flex justify-center lg:justify-end">
                    <div className="relative group">
                        <div className="absolute -inset-3 rounded-full bg-linear-to-r from-primary via-secondary to-accent opacity-25 blur-2xl group-hover:opacity-40 transition-opacity duration-500" />
                        <div className="relative p-1.5 rounded-full bg-linear-to-tr from-primary via-secondary to-accent shadow-xl">
                            <img
                                src="/amol-mahor.png"
                                alt="Amol Mahor — Full Stack Developer specializing in React.js, Next.js, Node.js, and PostgreSQL"
                                width={320}
                                height={320}
                                loading="eager"
                                decoding="async"
                                fetchPriority="high"
                                className="w-60 h-60 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full object-cover bg-white"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
