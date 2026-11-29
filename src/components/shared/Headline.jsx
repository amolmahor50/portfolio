import React from "react";

const Headline = ({
    title,
    highlight,
    subtitle,
    center = true,
    titleAs = "h1",
    breakLine = false,
    className = "",
}) => {
    const Tag = titleAs;
    const textAlign = center ? "text-center" : "";
    const mx = center ? "mx-auto" : "";

    return (
        <div className={`relative ${className}`}>
            {/* Glow blob — always visible behind the heading on every page */}
            <div className="pointer-events-none absolute -z-10 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-120 h-120 rounded-full bg-primary/20 blur-[130px]" />
            <div className="pointer-events-none absolute -z-10 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-70 h-70 rounded-full bg-secondary/10 blur-[80px]" />

            <div className={`relative space-y-3 sm:space-y-4 ${textAlign}`}>
                {/* Title */}
                <Tag className="scroll-m-20 text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-gray-900 leading-[1.15]">
                    {title}
                    {breakLine && <br />}
                    {highlight && (
                        <>
                            {" "}
                            <span className="bg-linear-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                                {highlight}
                            </span>
                        </>
                    )}
                </Tag>

                {/* Subtitle */}
                {subtitle && (
                    <p
                        className={`leading-relaxed text-gray-600 text-sm sm:text-base md:text-lg max-w-2xl ${mx}`}
                    >
                        {subtitle}
                    </p>
                )}
            </div>
        </div>
    );
};

export default Headline;
