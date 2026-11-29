import React from "react";
import { Mail, Phone, MapPin, Briefcase } from "lucide-react";

import Headline from "@/components/shared/Headline";
import { SITE_CONFIG } from "@/lib/seo";

const ContactSection = () => {
    const contactInfo = [
        {
            icon: <Mail size={20} aria-hidden="true" />,
            label: "Email Address",
            value: SITE_CONFIG.email,
            href: `mailto:${SITE_CONFIG.email}`,
            color: "text-primary",
        },
        {
            icon: <Phone size={20} aria-hidden="true" />,
            label: "Mobile Number",
            value: "+91 9673170912",
            href: "tel:+919673170912",
            color: "text-secondary",
        },
        {
            icon: <MapPin size={20} aria-hidden="true" />,
            label: "Location",
            value: `${SITE_CONFIG.location} (Open to Remote)`,
            color: "text-accent",
        },
        {
            icon: <Briefcase size={20} aria-hidden="true" />,
            label: "Availability",
            value: "Open to Full-Time Roles",
            color: "text-primary",
        },
    ];

    return (
        <div className="md:space-y-12 space-y-8 relative">
            <Headline
                titleAs="h2"
                title="Let's"
                highlight="Connect"
                subtitle="Open to Full-Stack and Frontend Software Engineer roles. Feel free to reach out for interviews, technical discussions, or opportunities."
            />

            <div className="bg-white border border-gray-200 shadow-xs overflow-hidden">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-gray-200">
                    {contactInfo.map((item, i) => (
                        <div
                            key={i}
                            className="bg-white p-6 md:p-7 flex flex-col justify-between space-y-4 hover:bg-gray-50/70 transition-colors"
                        >
                            <div
                                className={`p-2.5 bg-primary/10 w-max ${item.color} border border-primary/20`}
                            >
                                {item.icon}
                            </div>

                            <div className="space-y-1">
                                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                                    {item.label}
                                </p>

                                {item.href ? (
                                    <a
                                        href={item.href}
                                        className="text-sm md:text-base font-bold text-gray-900 hover:text-primary transition-colors break-all"
                                    >
                                        {item.value}
                                    </a>
                                ) : (
                                    <p className="text-sm md:text-base font-bold text-gray-900">
                                        {item.value}
                                    </p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ContactSection;
