import FadeContent from '@/components/FadeContent';
import { ProjectCaseStudyModal } from '@/components/portfolio/ProjectCaseStudyModal';
import { PORTFOLIO_PROJECTS, TECH_LOGO_MAP } from '@/data/projects';
import { type PortfolioProject } from '@/types';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check } from 'lucide-react';
import { type CSSProperties, useEffect, useMemo, useRef, useState } from 'react';

gsap.registerPlugin(ScrollTrigger);

type WorkTypeFilter = 'all' | 'personal' | 'client' | 'institutional';

const WORK_FILTERS: { id: WorkTypeFilter; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'personal', label: 'Personal Products' },
    { id: 'client', label: 'Client Work' },
    { id: 'institutional', label: 'Institutional Projects' },
];

function matchesWorkFilter(project: PortfolioProject, filter: WorkTypeFilter): boolean {
    if (filter === 'all') return true;
    if (filter === 'personal') {
        return project.projectType === 'Personal Product' || project.projectType === 'Personal Product / Concept';
    }
    if (filter === 'client') {
        return project.projectType === 'Client Work';
    }
    return project.projectType === 'Institutional Project';
}

interface WorkSectionProps {
    projects?: PortfolioProject[];
}

export function WorkSection({ projects = PORTFOLIO_PROJECTS }: WorkSectionProps) {
    const publishedProjects = useMemo(
        () =>
            projects
                .filter((project) => project.published)
                .map((project, catalogIndex) => ({
                    project,
                    catalogIndex,
                })),
        [projects],
    );

    const [activeFilter, setActiveFilter] = useState<WorkTypeFilter>('all');
    const [hasFiltered, setHasFiltered] = useState(false);
    const [isFiltering, setIsFiltering] = useState(false);
    const [activeModal, setActiveModal] = useState<{ project: PortfolioProject; index: number } | null>(null);
    const sectionRef = useRef<HTMLElement>(null);
    const stackListRef = useRef<HTMLDivElement>(null);
    const filterTweenRef = useRef<gsap.core.Tween | null>(null);
    const scrollTweenRef = useRef<gsap.core.Tween | null>(null);

    const smoothScrollToWork = (prefersReduced: boolean) => {
        const section = sectionRef.current;
        if (!section) return;

        scrollTweenRef.current?.kill();

        const navHeight =
            parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--mdl-nav-height')) || 89;
        const targetY = Math.max(0, Math.round(window.scrollY + section.getBoundingClientRect().top - navHeight));

        if (prefersReduced) {
            window.scrollTo({ top: targetY, behavior: 'auto' });
            return;
        }

        const scrollState = { y: window.scrollY };
        scrollTweenRef.current = gsap.to(scrollState, {
            y: targetY,
            duration: 0.68,
            ease: 'power3.inOut',
            onUpdate: () => {
                window.scrollTo({ top: scrollState.y, behavior: 'instant' as ScrollBehavior });
            },
            onComplete: () => {
                scrollTweenRef.current = null;
                ScrollTrigger.refresh();
            },
        });
    };

    const handleFilterSelect = (filterId: WorkTypeFilter) => {
        if (filterId === activeFilter) return;

        filterTweenRef.current?.kill();

        const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
        smoothScrollToWork(prefersReduced);

        const list = stackListRef.current;
        const cards = list ? Array.from(list.querySelectorAll<HTMLElement>('[data-work-card]')) : [];
        const unselectedCards = cards.filter((card) => {
            const projectId = card.dataset.projectId;
            const entry = publishedProjects.find(({ project }) => project.id === projectId);
            return entry ? !matchesWorkFilter(entry.project, filterId) : true;
        });

        if (prefersReduced || unselectedCards.length === 0) {
            setIsFiltering(false);
            setHasFiltered(true);
            setActiveFilter(filterId);
            return;
        }

        setIsFiltering(true);
        filterTweenRef.current = gsap.to(unselectedCards, {
            opacity: 0,
            y: -14,
            scale: 0.985,
            duration: 0.3,
            stagger: 0.025,
            ease: 'power2.out',
            onComplete: () => {
                filterTweenRef.current = null;
                setIsFiltering(false);
                setHasFiltered(true);
                setActiveFilter(filterId);
            },
        });
    };

    const filterCounts = useMemo(
        () => ({
            all: publishedProjects.length,
            personal: publishedProjects.filter(({ project }) => matchesWorkFilter(project, 'personal')).length,
            client: publishedProjects.filter(({ project }) => matchesWorkFilter(project, 'client')).length,
            institutional: publishedProjects.filter(({ project }) => matchesWorkFilter(project, 'institutional')).length,
        }),
        [publishedProjects],
    );

    const visibleProjects = useMemo(
        () => publishedProjects.filter(({ project }) => matchesWorkFilter(project, activeFilter)),
        [publishedProjects, activeFilter],
    );

    useEffect(() => {
        const list = stackListRef.current;
        if (!list) return;

        const mm = gsap.matchMedia();

        mm.add('(prefers-reduced-motion: no-preference)', () => {
            const cards = Array.from(list.querySelectorAll<HTMLElement>('[data-work-card]'));
            if (!cards.length) return;

            const ctx = gsap.context(() => {
                if (hasFiltered) {
                    gsap.fromTo(
                        cards,
                        { opacity: 0, y: 16, scale: 0.99 },
                        {
                            opacity: 1,
                            y: 0,
                            scale: 1,
                            duration: 0.45,
                            stagger: 0.045,
                            ease: 'power2.out',
                            clearProps: 'transform,opacity',
                            onComplete: () => ScrollTrigger.refresh(),
                        },
                    );
                }

                if (window.matchMedia('(min-width: 768px)').matches && cards.length > 1) {
                    cards.forEach((card, index) => {
                        const inner = card.firstElementChild as HTMLElement | null;
                        if (!inner) return;
                        gsap.set(inner, { opacity: 1 });

                        const nextCard = cards[index + 1];
                        if (!nextCard) return;

                        // Subtle content dim on the covered card as the next card slides smoothly over it
                        gsap.to(inner, {
                            opacity: 0.45,
                            ease: 'none',
                            scrollTrigger: {
                                trigger: nextCard,
                                start: 'top 78%',
                                end: () => {
                                    const stickyTop = parseFloat(getComputedStyle(nextCard).top) || 120;
                                    return `top ${Math.round(stickyTop + 16)}px`;
                                },
                                scrub: true,
                                invalidateOnRefresh: true,
                            },
                        });
                    });
                }
            }, list);

            return () => ctx.revert();
        });

        ScrollTrigger.refresh();

        return () => {
            mm.revert();
        };
    }, [visibleProjects.length, activeFilter, hasFiltered]);

    useEffect(() => {
        return () => {
            filterTweenRef.current?.kill();
            scrollTweenRef.current?.kill();
        };
    }, []);

    const visibleCountLabel = String(visibleProjects.length).padStart(2, '0');
    const totalCountLabel = String(publishedProjects.length).padStart(2, '0');

    return (
        <section
            ref={sectionRef}
            id="work"
            aria-labelledby="work-section-heading"
            className="mdl-work-section relative z-20 scroll-mt-[var(--mdl-nav-height)] py-16 sm:py-20 lg:py-24"
        >
            <div className="mdl-container relative z-10">
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-10 xl:gap-14">
                    {/* LEFT COLUMN (~33%): Sticky Editorial Introduction, Filter Chips & Project Count */}
                    <aside className="lg:sticky lg:top-[calc(var(--mdl-nav-height)+2rem)] lg:col-span-4 lg:self-start">
                        <FadeContent duration={0.8} blur={true} ease="power2.out" threshold={0.12} once={true}>
                            <p className="mdl-work-eyebrow mb-3">Selected Work</p>

                            <h2 id="work-section-heading" className="mdl-work-v1-heading uppercase">
                                Built for <span className="text-[#C6A66B]">real work,</span> not just pretty screens.
                            </h2>

                            <p className="mt-4 max-w-[38ch] font-[Poppins] text-sm leading-relaxed text-[#A1A1A1]">
                                From custom business systems and healthcare platforms to web applications and client websites,
                                here is a curated selection of shipped products and production builds.
                            </p>
                        </FadeContent>

                        <FadeContent
                            duration={0.8}
                            blur={true}
                            ease="power2.out"
                            threshold={0.12}
                            delay={0.14}
                            once={true}
                        >
                            {/* Category Filter Chips */}
                            <div
                                role="group"
                                aria-label="Filter projects by type"
                                className="mt-6 flex flex-wrap gap-2"
                            >
                                {WORK_FILTERS.map((filter) => {
                                    const isActive = activeFilter === filter.id;
                                    const count = filterCounts[filter.id];
                                    return (
                                        <button
                                            key={filter.id}
                                            type="button"
                                            aria-pressed={isActive}
                                            onClick={() => handleFilterSelect(filter.id)}
                                            className="mdl-work-chip"
                                        >
                                            <span>{filter.label}</span>
                                            <span
                                                className={`text-[10px] ${
                                                    isActive ? 'text-[#111111]/80' : 'text-[#A1A1A1]/70'
                                                }`}
                                            >
                                                {String(count).padStart(2, '0')}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Project Count Indicator */}
                            <div className="mt-6 flex items-center gap-3 border-t border-[#303030] pt-4 font-[Poppins] text-[11px] font-medium tracking-[0.16em] text-[#A1A1A1] uppercase">
                                <span className="font-semibold text-[#C6A66B]">
                                    {visibleCountLabel} / {totalCountLabel}
                                </span>
                                <span>Projects Shown</span>
                                <span className="ml-auto text-[#F5F1E8]/60">2024—2026</span>
                            </div>
                        </FadeContent>
                    </aside>

                    {/* RIGHT COLUMN (~67%): Scroll-Driven Stacked Project Cards */}
                    <div ref={stackListRef} className="mdl-work-stack-list lg:col-span-8">
                        {visibleProjects.map(({ project, catalogIndex }, visibleIndex) => {
                            const indexNumber = String(catalogIndex + 1).padStart(2, '0');
                            const imageSrc = project.featuredImage ?? project.thumbnail;
                            const cardFeatures = (project.features ?? project.caseStudy?.features ?? []).slice(0, 3);
                            const isMediaFirstDesktop = catalogIndex % 2 === 1;
                            const stackStyle = {
                                zIndex: visibleIndex + 1,
                            } as CSSProperties;

                            return (
                                <article
                                    key={project.id}
                                    data-work-card
                                    data-project-id={project.id}
                                    aria-busy={isFiltering || undefined}
                                    style={stackStyle}
                                    className="mdl-work-v1-card rounded-xl"
                                >
                                    <div className="grid grid-cols-1 md:h-full md:grid-cols-2">
                                        {/* Editorial Project Details (Second on mobile; alternates left/right on tablet/desktop) */}
                                        <FadeContent
                                            duration={hasFiltered ? 0.55 : 0.8}
                                            blur={true}
                                            ease="power2.out"
                                            trigger={hasFiltered ? 'mount' : 'scroll'}
                                            threshold={0.08}
                                            delay={0.04}
                                            once={true}
                                            className={`order-2 flex flex-col justify-between p-5 sm:p-6 md:h-full lg:p-7 ${
                                                isMediaFirstDesktop ? 'md:order-2' : 'md:order-1'
                                            }`}
                                        >
                                            <div>
                                                {/* Meta Row: Number, Category · Year, Status */}
                                                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                                                    <span className="mdl-work-card-number">{indexNumber}</span>
                                                    <span className="font-[Poppins] text-[11px] font-medium tracking-[0.14em] text-[#A1A1A1] uppercase">
                                                        {project.categoryLabel} · {project.year}
                                                    </span>
                                                    {project.status ? (
                                                        <span className="rounded border border-[#A98B55]/50 bg-[#C6A66B]/10 px-2 py-0.5 font-[Poppins] text-[10px] font-semibold tracking-[0.12em] text-[#DDC28D] uppercase">
                                                            {project.status}
                                                        </span>
                                                    ) : null}
                                                </div>

                                                {/* Project Title */}
                                                <h3 className="mdl-work-card-title mt-2 line-clamp-2 uppercase">
                                                    <button
                                                        type="button"
                                                        onClick={() => setActiveModal({ project, index: catalogIndex })}
                                                        className="cursor-pointer text-left uppercase focus-visible:ring-2 focus-visible:ring-[#C6A66B] focus-visible:ring-offset-4 focus-visible:ring-offset-[#131210] focus-visible:outline-hidden"
                                                    >
                                                        {project.title}
                                                    </button>
                                                </h3>

                                                {/* Short Description */}
                                                <p className="mt-2 line-clamp-2 font-[Poppins] text-xs leading-relaxed text-[#A1A1A1] sm:text-[13px]">
                                                    {project.description}
                                                </p>

                                                {/* Structured Type, Tech Stack & Key Features */}
                                                <div className="mt-4 space-y-2.5 border-t border-[#303030]/80 pt-3.5">
                                                    <div className="grid grid-cols-[5.5rem_1fr] items-baseline gap-2 font-[Poppins] text-[11px]">
                                                        <span className="font-medium tracking-[0.12em] text-[#A1A1A1]/80 uppercase">
                                                            Type
                                                        </span>
                                                        <span className="truncate font-medium text-[#F5F1E8]/90">
                                                            {project.projectType} · {project.categoryLabel}
                                                        </span>
                                                    </div>

                                                    {project.technologies.length > 0 ? (
                                                        <div className="grid grid-cols-[5.5rem_1fr] items-center gap-2">
                                                            <span className="font-[Poppins] text-[11px] font-medium tracking-[0.12em] text-[#A1A1A1]/80 uppercase">
                                                                Tech Stack
                                                            </span>
                                                            <ul
                                                                aria-label="Technologies used"
                                                                className="flex flex-wrap gap-1.5"
                                                            >
                                                                {project.technologies.slice(0, 4).map((tech) => {
                                                                    const iconSrc = TECH_LOGO_MAP[tech];
                                                                    return (
                                                                        <li
                                                                            key={tech}
                                                                            className="inline-flex items-center gap-1 rounded border border-[#303030] bg-[#1A1917] px-2 py-0.5 font-[Poppins] text-[10.5px] font-medium text-[#F5F1E8]/85"
                                                                        >
                                                                            {iconSrc ? (
                                                                                <img
                                                                                    src={iconSrc}
                                                                                    alt=""
                                                                                    aria-hidden="true"
                                                                                    className="h-3 w-3 shrink-0 object-contain"
                                                                                />
                                                                            ) : null}
                                                                            <span>{tech}</span>
                                                                        </li>
                                                                    );
                                                                })}
                                                            </ul>
                                                        </div>
                                                    ) : null}

                                                    {cardFeatures.length > 0 ? (
                                                        <div className="grid grid-cols-[5.5rem_1fr] items-start gap-2 pt-0.5">
                                                            <span className="font-[Poppins] text-[11px] font-medium tracking-[0.12em] text-[#A1A1A1]/80 uppercase">
                                                                Features
                                                            </span>
                                                            <ul className="space-y-1">
                                                                {cardFeatures.map((feat) => (
                                                                    <li
                                                                        key={feat}
                                                                        className="flex items-start gap-1.5 font-[Poppins] text-[11px] leading-snug text-[#F5F1E8]/80"
                                                                    >
                                                                        <Check
                                                                            className="mt-0.5 size-3 shrink-0 text-[#C6A66B]"
                                                                            aria-hidden="true"
                                                                        />
                                                                        <span className="line-clamp-1">{feat}</span>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    ) : null}
                                                </div>
                                            </div>

                                            {/* Actions Row */}
                                            <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-[#303030]/80 pt-3.5">
                                                <button
                                                    type="button"
                                                    onClick={() => setActiveModal({ project, index: catalogIndex })}
                                                    className="mdl-work-action inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-[#C6A66B] px-3.5 py-2 font-[Poppins] text-[11px] font-semibold tracking-[0.12em] text-[#111111] uppercase transition-colors hover:bg-[#DDC28D] focus-visible:ring-2 focus-visible:ring-[#C6A66B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#131210] focus-visible:outline-hidden"
                                                >
                                                    <span>View Case Study</span>
                                                    <ArrowUpRight
                                                        className="mdl-work-action-arrow h-3.5 w-3.5"
                                                        aria-hidden="true"
                                                    />
                                                </button>

                                                {project.projectUrl ? (
                                                    <a
                                                        href={project.projectUrl}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="mdl-work-action inline-flex items-center gap-1.5 rounded-md border border-[#A98B55]/60 px-3.5 py-2 font-[Poppins] text-[11px] font-medium tracking-[0.12em] text-[#F5F1E8] uppercase transition-colors hover:border-[#DDC28D] hover:text-[#DDC28D] focus-visible:ring-2 focus-visible:ring-[#C6A66B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#131210] focus-visible:outline-hidden"
                                                    >
                                                        <span>Visit Project</span>
                                                        <ArrowUpRight
                                                            className="mdl-work-action-arrow h-3.5 w-3.5"
                                                            aria-hidden="true"
                                                        />
                                                    </a>
                                                ) : null}
                                            </div>
                                        </FadeContent>

                                        {/* Full-Bleed Project Visual (Top on mobile; alternates left/right on tablet/desktop) */}
                                        <FadeContent
                                            duration={hasFiltered ? 0.55 : 0.8}
                                            blur={true}
                                            ease="power2.out"
                                            trigger={hasFiltered ? 'mount' : 'scroll'}
                                            threshold={0.08}
                                            delay={0.12}
                                            once={true}
                                            className={`order-1 border-b border-[#303030] md:h-full md:border-b-0 ${
                                                isMediaFirstDesktop ? 'md:order-1 md:border-r' : 'md:order-2 md:border-l'
                                            }`}
                                        >
                                            <button
                                                type="button"
                                                onClick={() => setActiveModal({ project, index: catalogIndex })}
                                                aria-label={`Open ${project.title} case study`}
                                                className="block aspect-[16/10] w-full cursor-pointer overflow-hidden bg-[#181816] text-left focus-visible:ring-2 focus-visible:ring-[#C6A66B] focus-visible:outline-hidden md:aspect-auto md:h-full"
                                            >
                                                {imageSrc ? (
                                                    <img
                                                        src={imageSrc}
                                                        alt={project.imageAlt || `${project.title} preview`}
                                                        loading={visibleIndex < 3 ? 'eager' : 'lazy'}
                                                        decoding="async"
                                                        className={
                                                            project.isLogoVisual
                                                                ? 'h-full w-full object-contain p-10 transition-transform duration-500'
                                                                : 'mdl-work-media-img'
                                                        }
                                                    />
                                                ) : (
                                                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
                                                        <span className="font-[Poppins] text-xs tracking-[0.16em] text-[#A1A1A1] uppercase">
                                                            {indexNumber} / {project.categoryLabel}
                                                        </span>
                                                        <strong className="font-display text-2xl tracking-wide text-[#F5F1E8] uppercase">
                                                            {project.title}
                                                        </strong>
                                                    </div>
                                                )}
                                            </button>
                                        </FadeContent>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </div>

            {activeModal ? (
                <ProjectCaseStudyModal
                    project={activeModal.project}
                    projectIndex={activeModal.index}
                    projects={publishedProjects.map((entry) => entry.project)}
                    onClose={() => setActiveModal(null)}
                    onSelectProject={(project, index) => setActiveModal({ project, index })}
                />
            ) : null}
        </section>
    );
}

export default WorkSection;
