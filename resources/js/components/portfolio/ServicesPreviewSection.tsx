import FadeContent from '@/components/FadeContent';
import { ArrowUpRight } from 'lucide-react';

interface ServiceTechBadge {
    name: string;
    iconSrc: string;
    darkFilter?: boolean;
}

interface CoreServiceItem {
    number: string;
    title: string;
    description: string;
    badges: ServiceTechBadge[];
}

const PROCESS_STEPS = [
    { title: 'Design', subtitle: 'Plan & Create' },
    { title: 'Develop', subtitle: 'Build & Integrate' },
    { title: 'Scale', subtitle: 'Optimize & Grow' },
];

const CORE_SERVICES: CoreServiceItem[] = [
    {
        number: '01',
        title: 'Web Design & Development',
        description:
            'Responsive websites, landing pages, and business websites built for performance and usability.',
        badges: [
            { name: 'WordPress', iconSrc: '/images/tech/color/wordpress.svg' },
            { name: 'Elementor', iconSrc: '/images/tech/color/elementor.svg' },
            { name: 'Divi', iconSrc: '/images/tech/color/divi.svg' },
            { name: 'HTML5', iconSrc: '/images/tech/color/html5.svg' },
            { name: 'CSS3', iconSrc: '/images/tech/color/css3.svg' },
        ],
    },
    {
        number: '02',
        title: 'Funnels & Automation',
        description:
            'GoHighLevel funnels, CRM workflows, email automation, and lead-generation systems.',
        badges: [
            { name: 'GoHighLevel', iconSrc: '/images/tech/color/gohighlevel.svg' },
            { name: 'Klaviyo', iconSrc: '/images/tech/color/klaviyo.svg', darkFilter: true },
            { name: 'Mailchimp', iconSrc: '/images/tech/color/mailchimp.svg' },
            { name: 'n8n', iconSrc: '/images/tech/color/n8n.svg' },
        ],
    },
    {
        number: '03',
        title: 'Custom Web Applications',
        description:
            'Custom business systems, dashboards, management platforms, APIs, and database-driven applications.',
        badges: [
            { name: 'Laravel', iconSrc: '/images/tech/color/laravel.svg' },
            { name: 'React', iconSrc: '/images/tech/color/react.svg' },
            { name: 'MySQL', iconSrc: '/images/tech/color/mysql.svg' },
            { name: 'TypeScript', iconSrc: '/images/tech/color/typescript.svg' },
            { name: 'PHP', iconSrc: '/images/tech/color/php.svg' },
        ],
    },
    {
        number: '04',
        title: 'UI/UX & Graphic Design',
        description:
            'User interfaces, visual identities, digital assets, and graphics that support a consistent brand experience.',
        badges: [
            { name: 'Figma', iconSrc: '/images/tech/color/figma.svg' },
            { name: 'Adobe Photoshop', iconSrc: '/images/tech/color/photoshop.svg' },
            { name: 'Adobe Illustrator', iconSrc: '/images/tech/color/illustrator.svg' },
            { name: 'Canva', iconSrc: '/images/tech/color/canva.svg' },
        ],
    },
];

export function ServicesPreviewSection() {
    return (
        <section
            id="services"
            aria-labelledby="services-heading"
            className="mdl-services-section relative z-20 scroll-mt-[calc(var(--mdl-nav-height)+1.5rem)] py-16 sm:py-20 lg:py-24"
        >
            <div className="mdl-container">
                <FadeContent duration={0.8} blur={true} ease="power2.out" threshold={0.08} once={true}>
                    <div className="mdl-services-panel p-6 sm:p-10 lg:p-12 xl:p-14">
                        {/* Two-Column Editorial Header */}
                        <header className="grid grid-cols-1 gap-7 border-b border-[#111111]/20 pb-8 sm:pb-10 lg:grid-cols-12 lg:items-center lg:gap-10">
                            {/* Left Column: Eyebrow + Condensed Display / Script Hybrid Heading */}
                            <div className="lg:col-span-6">
                                <div className="mb-3 flex items-center gap-3">
                                    <span aria-hidden="true" className="h-[1.5px] w-7 bg-[#111111]" />
                                    <p className="mdl-services-eyebrow">What I Do</p>
                                </div>

                                <h2 id="services-heading" className="mdl-services-heading uppercase">
                                    DIGITAL SOLUTIONS, BUILT
                                    <br />
                                    FROM{' '}
                                    <span className="mdl-services-script-accent inline-block pl-0.5">
                                        Ideas to Execution.
                                    </span>
                                </h2>
                            </div>

                            {/* Right Column: Intro Copy + 3-Column Process Strip */}
                            <div className="lg:col-span-6 lg:border-l lg:border-[#111111]/20 lg:pl-10">
                                <p className="max-w-[46ch] font-[Poppins] text-sm leading-[1.68] text-[#111111]/88 sm:text-[15px]">
                                    I design and develop websites, custom applications, and scalable business systems
                                    that turn ideas into reliable digital products.
                                </p>

                                <div className="mt-6 grid grid-cols-3 divide-x divide-[#111111]/22 border-t border-[#111111]/15 pt-4">
                                    {PROCESS_STEPS.map((step, index) => (
                                        <div
                                            key={step.title}
                                            className={index === 0 ? 'pr-3' : index === 1 ? 'px-3 sm:px-5' : 'pl-3 sm:pl-5'}
                                        >
                                            <p className="font-[Poppins] text-xs font-bold text-[#111111] sm:text-sm">
                                                {step.title}
                                            </p>
                                            <p className="mt-0.5 font-[Poppins] text-[10.5px] leading-snug text-[#111111]/75 sm:text-xs">
                                                {step.subtitle}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </header>

                        {/* 2 x 2 Services Grid */}
                        <div className="grid grid-cols-1 gap-5 py-8 sm:gap-6 sm:py-10 md:auto-rows-fr md:grid-cols-2">
                            {CORE_SERVICES.map((service) => (
                                <article key={service.number} data-service-card className="mdl-services-card p-5 sm:p-6">
                                    {/* Top: Black Numbered Block + Vertical Divider + Title & Description */}
                                    <div className="flex items-start gap-4 sm:gap-5">
                                        <div className="shrink-0 border-r border-[#111111]/15 pr-4 sm:pr-5">
                                            <div className="mdl-services-number-box flex size-13 items-center justify-center rounded-xl sm:size-15">
                                                {service.number}
                                            </div>
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <h3 className="mdl-services-item-title uppercase">{service.title}</h3>
                                            <p className="mt-2 font-[Poppins] text-xs leading-[1.68] text-[#111111]/82 sm:text-[13.5px]">
                                                {service.description}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Bottom: Technology Pill Badges with Brand SVG Icons */}
                                    <ul
                                        aria-label={`${service.title} technologies`}
                                        className="mt-5 flex flex-wrap gap-2 border-t border-[#111111]/12 pt-4"
                                    >
                                        {service.badges.map((badge) => (
                                            <li key={badge.name} className="mdl-services-pill">
                                                <img
                                                    src={badge.iconSrc}
                                                    alt=""
                                                    aria-hidden="true"
                                                    width={16}
                                                    height={16}
                                                    className={`size-4 shrink-0 object-contain ${
                                                        badge.darkFilter ? 'brightness-0' : ''
                                                    }`}
                                                />
                                                <span>{badge.name}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </article>
                            ))}
                        </div>

                        {/* Bottom CTA Strip */}
                        <div
                            id="contact"
                            className="flex flex-col items-start justify-between gap-4 border-t border-[#111111]/20 pt-6 sm:flex-row sm:items-center sm:pt-7"
                        >
                            <p className="font-[Poppins] text-xs font-semibold tracking-[0.12em] text-[#111111]/88 uppercase sm:text-[13px]">
                                Have a project in mind? Let&apos;s turn your idea into something functional.
                            </p>

                            <a
                                href="mailto:michaeld000021@gmail.com"
                                className="mdl-services-cta inline-flex w-full shrink-0 items-center justify-center gap-2.5 rounded-lg bg-[#111111] px-6 py-3.5 font-[Poppins] text-xs font-semibold tracking-[0.14em] text-[#F5F1E8] uppercase transition-colors hover:bg-[#202020] hover:text-[#DFBA74] focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2 focus-visible:ring-offset-[#DFBA74] focus-visible:outline-hidden sm:w-auto"
                            >
                                <span>Let&apos;s Work Together</span>
                                <ArrowUpRight className="mdl-services-cta-arrow size-4" aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                </FadeContent>
            </div>
        </section>
    );
}

export default ServicesPreviewSection;
