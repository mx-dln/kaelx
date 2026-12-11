import { AboutSection } from '@/components/portfolio/AboutSection';
import { ContactSection } from '@/components/portfolio/ContactSection';
import { PortfolioFooter } from '@/components/portfolio/PortfolioFooter';
import { PortfolioHero } from '@/components/portfolio/portfolio-hero';
import { PortfolioNavbar } from '@/components/portfolio/portfolio-navbar';
import { ServicesPreviewSection } from '@/components/portfolio/ServicesPreviewSection';
import { TrustedByWorkSection } from '@/components/portfolio/TrustedByWorkSection';
import { WorkSection } from '@/components/portfolio/WorkSection';
import { type HeroSettingData } from '@/types';
import { Head } from '@inertiajs/react';

const FALLBACK_HERO: HeroSettingData = {
    id: null,
    name: 'Default MDL Hero',
    is_active: true,
    brand_logo: '/images/hero/mdl-logo.png',
    brand_name: 'MDL',
    brand_descriptor: 'Michael de Leon',
    navigation_links: [
        { label: 'HOME', href: '#home' },
        { label: 'WORK', href: '#work' },
        { label: 'SERVICES', href: '#services' },
        { label: 'ABOUT', href: '#about' },
        { label: 'CONTACT', href: '#contact' },
    ],
    cta_label: "LET'S WORK",
    cta_destination: '#contact',
    eyebrow: null,
    first_heading: 'MICHAEL',
    first_heading_image: '/images/hero/michael-heading.png',
    script_heading: 'Ideas to',
    main_heading: 'REALITY',
    designation: 'Developer · Designer · System Builder',
    description: 'I design, develop, and build digital solutions that turn ideas into real, scalable and impactful products.',
    portrait_image: '/images/hero/michael-portrait.png',
    portrait_alt: 'Michael de Leon — Developer, Designer, and System Builder',
    experience_value: '5+',
    experience_label: 'Years Experience',
    projects_value: '30+',
    projects_label: 'Projects Delivered',
    background_config: {
        background_image: '/images/hero/hero-bg.png',
        show_waves: true,
        show_glow: true,
        show_dots: true,
        show_corner_accents: true,
        glow_intensity: 65,
        overlay_opacity: 12,
    },
};

interface WelcomeProps {
    hero?: HeroSettingData;
}

export default function Welcome({ hero = FALLBACK_HERO }: WelcomeProps) {
    const activeHero = hero ?? FALLBACK_HERO;
    const pageTitle = activeHero.brand_descriptor
        ? `${activeHero.brand_name} — ${activeHero.brand_descriptor}`
        : activeHero.brand_name;

    return (
        <>
            <Head title={pageTitle}>
                <meta name="description" content={activeHero.description} />
            </Head>

            <div className="mdl-portfolio-shell min-h-dvh w-full overflow-x-clip bg-[#111111] text-[#F5F1E8]">
                <a
                    href="#home-main"
                    className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-[#C6A66B] focus:px-4 focus:py-2 focus:font-semibold focus:text-[#111111]"
                >
                    Skip to main content
                </a>

                <PortfolioNavbar hero={activeHero} />

                <main id="home-main">
                    <PortfolioHero hero={activeHero} />
                    <TrustedByWorkSection />
                    <div className="mdl-continuous-canvas">
                        <WorkSection />
                        <ServicesPreviewSection />
                        <AboutSection />
                        <ContactSection />
                    </div>
                </main>

                <PortfolioFooter hero={activeHero} />
            </div>
        </>
    );
}
