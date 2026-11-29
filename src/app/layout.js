import { Outfit } from "next/font/google";
import "./globals.css";
import Footer from "@/components/layout/Footer";
import ScrollToTopButton from "@/components/shared/ScrollToTopButton";
import JsonLd from "@/components/seo/JsonLd";
import { baseMetadata } from "@/lib/seo";

const outfit = Outfit({
    subsets: ["latin"],
    variable: "--font-outfit",
    display: "swap",
});

export const metadata = baseMetadata;

export default function RootLayout({ children }) {
    return (
        <html lang="en" className={outfit.variable}>
            <body className={outfit.className}>
                <JsonLd />

                {/* Accessibility: Skip to main content link */}
                <a
                    href="#main-content"
                    className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-white focus:font-semibold"
                >
                    Skip to main content
                </a>

                <div className="min-h-screen overflow-hidden flex flex-col relative bg-background text-foreground">
                    {/* Ambient Radial Background Glow */}
                    <div
                        className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none bg-background"
                        aria-hidden="true"
                    >
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[500px] bg-linear-to-b from-primary/15 via-secondary/10 to-transparent blur-[120px] rounded-full" />
                        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-secondary/10 blur-[150px]" />
                        <div className="absolute top-[40%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-primary/10 blur-[140px]" />
                    </div>

                    <main
                        id="main-content"
                        className="flex-grow w-full max-w-6xl mx-auto px-4 md:px-8 pt-10 md:pt-14 pb-12"
                    >
                        {children}
                    </main>

                    <ScrollToTopButton />
                    <Footer />
                </div>
            </body>
        </html>
    );
}
