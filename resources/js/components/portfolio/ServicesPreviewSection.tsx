import FadeContent from '@/components/FadeContent';
import { ArrowUpRight, Cloud, Code2, Megaphone, Monitor, PenTool, ShoppingCart, type LucideIcon } from 'lucide-react';

interface ServiceCardItem {
    number: string;
    title: string;
    description: string;
    image: string;
    imageAlt: string;
    Icon: LucideIcon;
}

const SERVICE_CARDS: ServiceCardItem[] = [
    {
        number: '01',
        title: 'WEBSITE DESIGN & DEVELOPMENT',
        description: 'Modern, responsive, and high-performing websites that look great and deliver results.',
        image: '/images/services/website-design.webp',
        imageAlt: 'Laptop displaying a modern dark-mode web design',
        Icon: Monitor,
    },
    {
        number: '02',
        title: 'WEB APPLICATION & SYSTEM DEVELOPMENT',
        description: 'Custom web systems and business applications built for real operational needs.',
        image: '/images/services/web-applications.webp',
        imageAlt: 'Layered custom web application dashboard interfaces',
        Icon: Code2,
    },
    {
        number: '03',
        title: 'E-COMMERCE SOLUTIONS',
        description: 'Online stores and e-commerce systems designed to sell, manage, and scale.',
        image: '/images/services/ecommerce.webp',
        imageAlt: 'Laptop displaying a modern e-commerce storefront',
        Icon: ShoppingCart,
    },
    {
        number: '04',
        title: 'GRAPHIC DESIGN & BRANDING',
        description: 'Visual identities, marketing assets, and designs that communicate and convert.',
        image: '/images/services/graphic-design.webp',
        imageAlt: 'MDL brand identity guidelines and visual design collateral',
        Icon: PenTool,
    },
    {
        number: '05',
        title: 'DIGITAL MARKETING & AUTOMATION',
        description: 'Campaigns, funnels, and automation setups that generate leads and drive growth.',
        image: '/images/services/digital-marketing.webp',
        imageAlt: 'Tablet displaying a digital marketing analytics dashboard',
        Icon: Megaphone,
    },
    {
        number: '06',
        title: 'IT SOLUTIONS & SYSTEM SUPPORT',
        description: 'Reliable setup, integration, and ongoing support for digital operations.',
        image: '/images/services/it-solutions.webp',
        imageAlt: 'Modular dark server infrastructure with neon-lime status lighting',
        Icon: Cloud,
    },
];

export function ServicesPreviewSection() {
    return (
        <section
            id="services"
            aria-labelledby="services-heading"
            className="mdl-services-section relative z-20 scroll-mt-[calc(var(--mdl-nav-height)+1.5rem)] border-t border-[#303030] pt-16 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28"
        >
            <div className="mdl-container">
                {/* Editorial Section Header */}
                <header data-services-header className="mb-12 sm:mb-14 lg:mb-16">
                    <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
                        <FadeContent
                            duration={0.8}
                            blur={true}
                            ease="power2.out"
                            threshold={0.12}
                            once={true}
                            className="lg:col-span-7"
                        >
                            <p className="mdl-services-eyebrow mb-2.5">( WHAT I DO )</p>
                            <h2
                                id="services-heading"
                                className="mdl-services-heading relative inline-block uppercase select-none"
                            >
                                <span className="text-white">SERV</span>
                                <span className="mdl-services-heading-outline">ICES.</span>
                                <span
                                    aria-hidden="true"
                                    className="absolute -right-4 top-1.5 size-2.5 bg-[#C6A66B] sm:-right-5 sm:size-3"
                                />
                            </h2>
                        </FadeContent>

                        <FadeContent
                            duration={0.8}
                            blur={true}
                            ease="power2.out"
                            threshold={0.12}
                            delay={0.14}
                            once={true}
                            className="lg:col-span-5 lg:flex lg:justify-end"
                        >
                            <p className="max-w-[42ch] font-[Poppins] text-sm leading-relaxed text-[#A1A1A1] sm:text-[15px]">
                                End-to-end digital solutions — from design to development — that help businesses build,
                                grow, and operate efficiently.
                            </p>
                        </FadeContent>
                    </div>
                </header>

                {/* 3-Column Editorial Service Grid */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
                    {SERVICE_CARDS.map(({ number, title, description, image, imageAlt, Icon }, index) => (
                        <FadeContent
                            key={number}
                            duration={0.8}
                            blur={true}
                            ease="power2.out"
                            threshold={0.08}
                            delay={(index % 3) * 0.1}
                            once={true}
                            className="flex"
                        >
                            <article data-service-card className="mdl-service-card w-full">
                            {/* Consistent 4:3 Visual */}
                            <div className="mdl-service-card-media aspect-[4/3] w-full">
                                <img
                                    src={image}
                                    alt={imageAlt}
                                    loading="lazy"
                                    decoding="async"
                                    className="mdl-service-card-img"
                                />
                            </div>

                            {/* Card Body */}
                            <div className="flex flex-1 flex-col p-6">
                                <div className="mb-4 flex items-center justify-between">
                                    <span
                                        aria-hidden="true"
                                        className="inline-flex size-9 items-center justify-center rounded-[0.375rem] bg-[#C6A66B] text-[#111111]"
                                    >
                                        <Icon className="size-[18px] stroke-[2.25]" />
                                    </span>

                                    <span className="font-display text-xl leading-none tracking-[0.06em] text-[#A98B55]">
                                        {number}
                                    </span>
                                </div>

                                <h3 className="mdl-service-card-title mb-2.5 uppercase">{title}</h3>

                                <p className="mb-6 flex-1 font-[Poppins] text-sm leading-[1.65] text-[#A1A1A1]">
                                    {description}
                                </p>

                                <div className="border-t border-[#303030] pt-4">
                                    <a
                                        href="#contact"
                                        className="inline-flex items-center gap-2 font-[Poppins] text-xs font-semibold tracking-[0.14em] text-[#C6A66B] uppercase transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-[#C6A66B] focus-visible:outline-hidden"
                                    >
                                        <span>LEARN MORE</span>
                                        <ArrowUpRight className="mdl-service-card-arrow size-3.5" aria-hidden="true" />
                                    </a>
                                </div>
                            </div>
                        </article>
                        </FadeContent>
                    ))}
                </div>

                {/* Preserved Contact Anchor */}
                <FadeContent duration={0.8} blur={true} ease="power2.out" threshold={0.1} delay={0.1} once={true}>
                    <div
                        id="contact"
                        className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#303030] pt-8 sm:flex-row sm:items-center"
                    >
                        <p className="font-[Poppins] text-xs font-medium tracking-[0.14em] text-[#A1A1A1] uppercase">
                            Have a project in mind? Let&apos;s turn your idea into something functional.
                        </p>
                        <a
                            href="mailto:michaeld000021@gmail.com"
                            className="inline-flex items-center gap-2 font-[Poppins] text-xs font-semibold tracking-[0.14em] text-[#C6A66B] uppercase transition-colors hover:text-white"
                        >
                            <span>LET&apos;S WORK TOGETHER</span>
                            <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </a>
                    </div>
                </FadeContent>
            </div>
        </section>
    );
}

export default ServicesPreviewSection;
