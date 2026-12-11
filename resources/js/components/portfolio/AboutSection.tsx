import FadeContent from '@/components/FadeContent';
import ReflectiveCard from '@/components/ReflectiveCard';
import {
    ArrowUpRight,
    BadgeCheck,
    Bot,
    Code2,
    Database,
    Download,
    GraduationCap,
    Layers,
    Layout,
    Webhook,
    Wrench,
    type LucideIcon,
} from 'lucide-react';
import { useEffect, useState } from 'react';

interface ExperienceEntry {
    organization: string;
    role: string;
    period: string;
    description: string;
}

interface SkillGroup {
    category: string;
    items: string;
    Icon: LucideIcon;
}

const BIOGRAPHY_PARAGRAPHS = [
    "I'm Michael P. De Leon, a Full-Stack Software Engineer from the Philippines with over 5 years of experience developing web applications, mobile solutions, business systems, and technology-driven projects.",
    'I graduated with a Bachelor of Science in Information Technology from Isabela State University – Cauayan Campus in 2022.',
    'My professional journey includes working with the Department of Science and Technology (DOST), where I contributed to software development, data processing, research, and technology solutions.',
    'Today, I focus on building functional, scalable, and user-friendly digital products — from business websites and custom management systems to mobile applications and AI-powered solutions.',
];

const EXPERIENCE_ENTRIES: ExperienceEntry[] = [
    {
        organization: 'Department of Science and Technology (DOST)',
        role: 'Technical Aide VI',
        period: 'May 2025 – June 2026',
        description:
            'Assisted in software development lifecycle activities, technical design, coding, testing, implementation, and junior computer programming tasks.',
    },
    {
        organization: 'Business Intelligence Research and Development Center (DOST)',
        role: 'Laboratory Aide',
        period: 'July 2022 – January 2023',
        description:
            'Contributed to software and algorithm development, data processing, data analysis, technical reports, and software development lifecycle activities.',
    },
];

const SKILL_GROUPS: SkillGroup[] = [
    {
        category: 'Programming',
        items: 'PHP, JavaScript, Python, Dart, SQL.',
        Icon: Code2,
    },
    {
        category: 'Frameworks',
        items: 'Laravel, Livewire, Flutter, Flask.',
        Icon: Layers,
    },
    {
        category: 'Frontend',
        items: 'HTML5, CSS3, Tailwind CSS, Bootstrap.',
        Icon: Layout,
    },
    {
        category: 'Database',
        items: 'MySQL, SQLite, Supabase.',
        Icon: Database,
    },
    {
        category: 'APIs',
        items: 'REST APIs, JSON APIs, Webhooks.',
        Icon: Webhook,
    },
    {
        category: 'AI & Automation',
        items: 'OpenAI API, Ollama, LangChain.',
        Icon: Bot,
    },
    {
        category: 'Tools',
        items: 'Git, GitHub, Composer, Node.js, Postman.',
        Icon: Wrench,
    },
];

export function AboutSection() {
    const [isTouchDevice, setIsTouchDevice] = useState(false);

    useEffect(() => {
        const mq = window.matchMedia?.('(hover: none), (pointer: coarse)');
        if (!mq) return;
        const update = () => setIsTouchDevice(mq.matches);
        update();
        mq.addEventListener?.('change', update);
        return () => mq.removeEventListener?.('change', update);
    }, []);

    return (
        <section
            id="about"
            aria-labelledby="about-heading"
            className="mdl-about-section relative z-20 scroll-mt-[calc(var(--mdl-nav-height)+1.5rem)] py-16 sm:py-20 lg:py-24"
        >
            <div className="mdl-container">
                {/* Part 1: Editorial 3-Column Introduction */}
                <FadeContent duration={0.8} ease="power2.out" threshold={0.08} once={true}>
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start lg:gap-10">
                        {/* Left: Vertical Reflective Glass Card with Transparent Portrait */}
                        <div className="min-w-0 md:col-span-5 lg:col-span-4">
                            <ReflectiveCard
                                theme="dark"
                                webcam={false}
                                tint="#E2CFA6"
                                metalness={0.85}
                                roughness={0.38}
                                blurStrength={10}
                                shine={0.85}
                                bevel={0.35}
                                glare={0.55}
                                enableTilt={!isTouchDevice}
                                tiltStrength={6}
                                intro={false}
                                radius={24}
                                className="mdl-about-reflective-card"
                            >
                                <img
                                    src="/images/about-portrait.png"
                                    alt="Michael P. De Leon — Full-Stack Software Engineer"
                                    width={742}
                                    height={1024}
                                    loading="lazy"
                                    className="mdl-about-portrait-img"
                                />
                                <div aria-hidden="true" className="mdl-about-card-top-scrim" />
                                <div aria-hidden="true" className="mdl-about-card-vignette" />
                                <div className="mdl-about-card-overlay">
                                    {/* Top Row: Verified Badge + Availability Status */}
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="inline-flex min-w-0 items-center gap-1.5 font-[Poppins] text-[9.5px] font-medium tracking-[0.12em] text-[#F5F1E8] uppercase sm:text-[10.5px]">
                                            <BadgeCheck className="size-3.5 shrink-0 text-[#D9B36F]" aria-hidden="true" />
                                            <span className="truncate">MDL · VERIFIED</span>
                                        </span>

                                        <span className="inline-flex min-w-0 items-center gap-1.5 font-[Poppins] text-[9px] font-medium tracking-[0.08em] text-[#F5F1E8]/80 uppercase sm:text-[10px]">
                                            <span
                                                aria-hidden="true"
                                                className="size-1.5 shrink-0 rounded-full bg-[#D9B36F] shadow-[0_0_8px_rgba(217,179,111,0.75)]"
                                            />
                                            <span className="truncate">AVAILABLE FOR PROJECTS</span>
                                        </span>
                                    </div>

                                    {/* Bottom Row: Name & Role */}
                                    <div className="min-w-0">
                                        <p className="font-[Poppins] text-base font-semibold leading-tight text-[#F5F1E8] sm:text-lg">
                                            Michael P. De Leon
                                        </p>
                                        <p className="mt-0.5 font-[Poppins] text-[11px] font-normal leading-snug text-[#D9B36F]/90 sm:text-xs">
                                            Full-Stack Developer · Designer
                                        </p>
                                    </div>
                                </div>
                            </ReflectiveCard>
                        </div>

                        {/* Center: Eyebrow, Display Heading, and Biography */}
                        <div className="min-w-0 md:col-span-7 lg:col-span-5">
                            <div className="mb-3 flex items-center gap-3">
                                <span aria-hidden="true" className="h-[1.5px] w-7 bg-[#D9B36F]" />
                                <p className="mdl-about-eyebrow">About Me</p>
                            </div>

                            <h2 id="about-heading" className="mdl-about-heading uppercase">
                                THE PERSON BEHIND
                                <br />
                                <span className="text-[#D9B36F]">THE BUILDS.</span>
                            </h2>

                            <div className="mt-6 space-y-4 font-[Poppins] text-sm leading-[1.72] text-[#CFC9BC] sm:text-[14.5px]">
                                {BIOGRAPHY_PARAGRAPHS.map((paragraph, index) => (
                                    <p key={index}>{paragraph}</p>
                                ))}
                            </div>
                        </div>

                        {/* Right: Restrained Education Panel + Compact Statistics Strip */}
                        <aside className="min-w-0 md:col-span-12 lg:col-span-3">
                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-1">
                                <div className="mdl-about-edu-panel p-5 sm:p-6">
                                    <div className="mb-3 flex items-center gap-2 text-[#D9B36F]">
                                        <GraduationCap className="size-4 shrink-0" aria-hidden="true" />
                                        <span className="font-[Poppins] text-[11px] font-semibold tracking-[0.2em] uppercase">
                                            Education
                                        </span>
                                    </div>

                                    <h3 className="font-[Poppins] text-sm font-semibold leading-snug text-[#F5F1E8]">
                                        Isabela State University – Cauayan Campus
                                    </h3>
                                    <p className="mt-1.5 font-[Poppins] text-xs leading-relaxed text-[#CFC9BC]">
                                        Bachelor of Science in Information Technology
                                    </p>

                                    <dl className="mt-4 space-y-1.5 border-t border-[#D9B36F]/20 pt-3.5 font-[Poppins] text-xs text-[#A8A297]">
                                        <div className="flex items-center justify-between gap-2">
                                            <dt className="text-[#8E887E]">Years</dt>
                                            <dd className="font-medium text-[#F5F1E8]">2018–2022</dd>
                                        </div>
                                        <div className="flex items-center justify-between gap-2">
                                            <dt className="text-[#8E887E]">Status</dt>
                                            <dd className="font-medium text-[#D9B36F]">Graduated</dd>
                                        </div>
                                        <div className="pt-1 text-[11.5px] leading-snug text-[#A8A297]">
                                            Cauayan City, Isabela, Philippines
                                        </div>
                                    </dl>
                                </div>

                                <div className="grid grid-cols-2 divide-x divide-[#D9B36F]/22 rounded-xl border border-[#D9B36F]/22 bg-[#0D0C0A] px-4 py-4">
                                    <div className="pr-3">
                                        <p className="mdl-about-stat-value">5+</p>
                                        <p className="mt-1 font-[Poppins] text-[11px] leading-snug text-[#A8A297]">
                                            Years Experience
                                        </p>
                                    </div>
                                    <div className="pl-4">
                                        <p className="mdl-about-stat-value">30+</p>
                                        <p className="mt-1 font-[Poppins] text-[11px] leading-snug text-[#A8A297]">
                                            Projects Delivered
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </aside>
                    </div>
                </FadeContent>

                {/* Horizontal Divider */}
                <hr className="my-12 border-0 border-t border-[#D9B36F]/22 sm:my-14 lg:my-16" />

                {/* Part 2: Lower Two-Column Section (Experience Timeline + Technical Expertise) */}
                <FadeContent duration={0.8} ease="power2.out" threshold={0.08} once={true}>
                    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
                        {/* Left Column: Professional Experience */}
                        <div className="min-w-0 lg:col-span-5">
                            <h3 className="mdl-about-subheading uppercase">Professional Experience</h3>

                            <ol className="mdl-about-timeline mt-7 space-y-8">
                                {EXPERIENCE_ENTRIES.map((entry) => (
                                    <li key={`${entry.organization}-${entry.period}`} className="relative">
                                        <span aria-hidden="true" className="mdl-about-timeline-marker" />
                                        <p className="font-[Poppins] text-[11px] font-semibold tracking-[0.16em] text-[#D9B36F] uppercase">
                                            {entry.period}
                                        </p>
                                        <h4 className="mt-1 font-[Poppins] text-base font-semibold leading-snug text-[#F5F1E8]">
                                            {entry.role}
                                        </h4>
                                        <p className="mt-0.5 font-[Poppins] text-xs font-medium text-[#A8A297]">
                                            {entry.organization}
                                        </p>
                                        <p className="mt-2.5 font-[Poppins] text-xs leading-[1.7] text-[#CFC9BC] sm:text-[13px]">
                                            {entry.description}
                                        </p>
                                    </li>
                                ))}
                            </ol>
                        </div>

                        {/* Right Column: Technical Expertise + Resume Download */}
                        <div className="min-w-0 lg:col-span-7">
                            <h3 className="mdl-about-subheading uppercase">Technical Expertise</h3>

                            <div className="mt-7 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
                                {SKILL_GROUPS.map(({ category, items, Icon }) => (
                                    <div key={category} className="mdl-about-skill-group">
                                        <div className="flex items-center gap-2.5">
                                            <Icon className="size-4 shrink-0 text-[#D9B36F]" aria-hidden="true" />
                                            <h4 className="font-[Poppins] text-xs font-semibold tracking-[0.14em] text-[#F5F1E8] uppercase">
                                                {category}
                                            </h4>
                                        </div>
                                        <p className="mt-2 font-[Poppins] text-xs leading-[1.65] text-[#A8A297] sm:text-[13px]">
                                            {items}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            {/* Download Resume Button */}
                            <div className="mt-8 pt-2">
                                <a
                                    href="/files/michael-de-leon-resume.pdf"
                                    download="michael-de-leon-resume.pdf"
                                    className="mdl-about-resume-btn inline-flex w-full items-center justify-center gap-2.5 px-6 py-3.5 font-[Poppins] text-xs font-semibold tracking-[0.14em] uppercase focus-visible:ring-2 focus-visible:ring-[#D9B36F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080807] focus-visible:outline-hidden sm:w-auto"
                                >
                                    <span>Download My Resume</span>
                                    <Download className="size-4 shrink-0" aria-hidden="true" />
                                </a>
                            </div>
                        </div>
                    </div>
                </FadeContent>

                {/* Final Bottom CTA */}
                <div className="mt-14 flex flex-col items-start justify-between gap-5 border-t border-[#D9B36F]/22 pt-8 sm:mt-16 sm:flex-row sm:items-center sm:pt-9">
                    <p className="font-[Poppins] text-xs font-semibold tracking-[0.14em] text-[#F5F1E8] uppercase sm:text-[13px]">
                        Let&apos;s turn your ideas into real, functional solutions.
                    </p>

                    <a
                        href="#contact"
                        className="mdl-about-cta inline-flex w-full shrink-0 items-center justify-center gap-2.5 rounded-lg border border-[#D9B36F]/45 bg-[#0D0C0A] px-6 py-3.5 font-[Poppins] text-xs font-semibold tracking-[0.14em] text-[#D9B36F] uppercase transition-colors hover:border-[#D9B36F] hover:bg-[#D9B36F] hover:text-[#080807] focus-visible:ring-2 focus-visible:ring-[#D9B36F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080807] focus-visible:outline-hidden sm:w-auto"
                    >
                        <span>Let&apos;s Work Together</span>
                        <ArrowUpRight className="mdl-about-cta-arrow size-4" aria-hidden="true" />
                    </a>
                </div>
            </div>
        </section>
    );
}

export default AboutSection;
