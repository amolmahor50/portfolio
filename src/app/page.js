import HeroSection from "@/components/sections/HeroSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import SkillsSection from "@/components/sections/SkillsSection";
import EducationSection from "@/components/sections/EducationSection";
import ContactSection from "@/components/sections/ContactSection";
import { SITE_CONFIG } from "@/lib/seo";

export async function generateMetadata() {
    return {
        title: SITE_CONFIG.title,
        description: SITE_CONFIG.description,
        alternates: {
            canonical: "/",
        },
    };
}

export default function Page() {
    return (
        <div className="space-y-20 md:space-y-28">
            <section id="home" aria-label="Introduction" className="scroll-mt-24">
                <HeroSection />
            </section>

            <section id="projects" aria-label="Featured Projects" className="scroll-mt-24">
                <ProjectsSection />
            </section>

            <section id="experience" aria-label="Professional Journey" className="scroll-mt-24">
                <ExperienceSection />
            </section>

            <section id="skills" aria-label="Technical Skills" className="scroll-mt-24">
                <SkillsSection />
            </section>

            <section
                id="education"
                aria-label="Education and Certifications"
                className="scroll-mt-24"
            >
                <EducationSection />
            </section>

            <section id="contact" aria-label="Contact Information" className="scroll-mt-24">
                <ContactSection />
            </section>
        </div>
    );
}
