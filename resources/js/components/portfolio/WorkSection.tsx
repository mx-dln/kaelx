import { ProjectCaseStudyModal } from '@/components/portfolio/ProjectCaseStudyModal';
import { PORTFOLIO_PROJECTS, TECH_LOGO_MAP } from '@/data/projects';
import { type PortfolioProject } from '@/types';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, Image as ImageIcon } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';

gsap.registerPlugin(ScrollTrigger);

export interface WorkSectionProps {
    projects?: PortfolioProject[];
}

function ProjectExhibitionMedia({ project, index }: { project: PortfolioProject; index: number }) {
    const image = project.featuredImage ?? project.thumbnail;

    if (image) {
        return (
            <div className="mdl-project-media relative aspect-[16/10] w-full overflow-hidden bg-[#080A08]">
                <img
                    src={image}
                    alt={project.imageAlt}
                    loading="lazy"
                    decoding="async"
                    width={1600}
                    height={1000}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    onError={(event) => {
                        event.currentTarget.style.display = 'none';
                        event.currentTarget.parentElement?.classList.add('is-missing');
                    }}
                />
                <div className="mdl-project-media__placeholder" aria-hidden="true">
                    <ImageIcon className="size-5 text-[#C6FF00]" />
                    <span>PROJECT IMAGE</span>
                    <strong>{project.title}</strong>
                    <small>{project.categoryLabel} · Add {project.slug}.webp</small>
                </div>
            </div>
        );
    }

    return (
        <div role="img" aria-label={`${project.title} screenshot placeholder`} className="mdl-project-media is-missing relative flex aspect-[16/10] w-full items-center justify-center">
            <div className="mdl-project-media__placeholder" aria-hidden="true">
                <ImageIcon className="size-5 text-[#C6FF00]" />
                <span>PROJECT IMAGE</span>
                <strong>{project.title}</strong>
                <small>{project.categoryLabel} · Add {project.slug}.webp</small>
            </div>
        </div>
    );
}

function StoriesProgress({ count, activeIndex }: { count: number; activeIndex: number }) {
    return (
        <div className="mdl-stories-progress" role="list" aria-label={`Project ${activeIndex + 1} of ${count}`}>
            {Array.from({ length: count }, (_, index) => (
                <span
                    key={index}
                    role="listitem"
                    aria-label={`Project ${index + 1}${index === activeIndex ? ', current' : index < activeIndex ? ', completed' : ', upcoming'}`}
                    className={`mdl-stories-progress__segment${index <= activeIndex ? ' is-filled' : ''}${index === activeIndex ? ' is-active' : ''}`}
                >
                    <span />
                </span>
            ))}
        </div>
    );
}

function ProjectSlide({
    project,
    index,
    onOpenCaseStudy,
}: {
    project: PortfolioProject;
    index: number;
    onOpenCaseStudy: (project: PortfolioProject) => void;
}) {
    const numberLabel = String(index + 1).padStart(2, '0');
    // Keep the desktop exhibition composition consistent with the art direction:
    // editorial copy on the left, project preview on the right.
    const isMediaFirst = false;

    return (
        <article className="group grid w-full grid-cols-1 items-center gap-6 lg:grid-cols-[0.78fr_1.5fr] lg:gap-10 xl:gap-16">
            {/* Editorial Copy Column */}
            <div
                className={`flex flex-col items-start gap-4 lg:col-span-5 lg:gap-5 ${
                    isMediaFirst ? 'lg:order-2' : 'lg:order-1'
                }`}
            >
                <div className="flex items-center gap-4">
                    <span className="font-display text-4xl leading-none text-[#C6FF00] sm:text-5xl">
                        {numberLabel}
                    </span>
                    <div className="h-7 w-px bg-white/15" aria-hidden="true" />
                    <div className="flex flex-col">
                        <span className="font-[Poppins] text-[0.6875rem] font-semibold tracking-[0.2em] text-white/90 uppercase">
                            {project.projectType}
                        </span>
                        <span className="font-[Poppins] text-[0.6875rem] tracking-[0.14em] text-[#A0A0A0] uppercase">
                            {project.categoryLabel}
                        </span>
                    </div>
                </div>

                <h3 className="mdl-work-stage-title text-white uppercase">{project.title}</h3>

                <p className="max-w-[42ch] font-[Poppins] text-base leading-relaxed text-[#B8B8B8] sm:text-lg">
                    {project.description}
                </p>

                {/* Restrained Inline Technology List */}
                <div className="flex flex-wrap gap-3" aria-label="Technologies">
                    {project.technologies.slice(0, 5).map((tech) => {
                        const logo = TECH_LOGO_MAP[tech];
                        return logo ? <img key={`${project.id}-${tech}`} src={logo} alt={tech} title={tech} width={30} height={30} loading="lazy" className="size-7 object-contain" /> : <span key={`${project.id}-${tech}`} className="text-xs text-white/75">{tech}</span>;
                    })}
                </div>

                {/* Minimal Action Row */}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                    {project.projectUrl ? (
                        <a
                            href={project.projectUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-11 items-center gap-2 bg-[#C6FF00] px-5 py-2.5 font-[Poppins] text-xs font-semibold tracking-[0.12em] text-[#080B05] uppercase transition hover:bg-[#D8FF3E] focus-visible:ring-2 focus-visible:ring-[#C6FF00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#030503] focus-visible:outline-hidden"
                        >
                            <span>
                                View Project
                                <span className="sr-only"> — {project.title}</span>
                            </span>
                            <ArrowUpRight className="size-4" aria-hidden="true" />
                        </a>
                    ) : null}

                    {project.caseStudy ? (
                        <button
                            type="button"
                            onClick={() => onOpenCaseStudy(project)}
                            className={`inline-flex min-h-11 cursor-pointer items-center gap-2 px-5 py-2.5 font-[Poppins] text-xs font-semibold tracking-[0.12em] uppercase transition focus-visible:ring-2 focus-visible:ring-[#C6FF00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#030503] focus-visible:outline-hidden ${
                                project.projectUrl
                                    ? 'border border-white/20 text-white hover:border-[#C6FF00] hover:text-[#C6FF00]'
                                    : 'border border-[#C6FF00]/75 text-[#C6FF00] hover:bg-[#C6FF00] hover:text-[#080B05]'
                            }`}
                        >
                            <span>
                                View Case Study
                                <span className="sr-only"> — {project.title}</span>
                            </span>
                            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                        </button>
                    ) : null}
                </div>
            </div>

            {/* Large Visual Showcase Column */}
            <div className={`w-full min-w-0 ${isMediaFirst ? 'lg:order-1' : 'lg:order-2'}`}>
                <ProjectExhibitionMedia project={project} index={index} />
            </div>
        </article>
    );
}

export function WorkSection({ projects = PORTFOLIO_PROJECTS }: WorkSectionProps) {
    const publishedProjects = useMemo(() => projects.filter((p) => p.published), [projects]);
    const [activeIndex, setActiveIndex] = useState(0);
    const [selectedProject, setSelectedProject] = useState<{ project: PortfolioProject; index: number } | null>(null);
    const activeIndexRef = useRef(0);

    const pinSectionRef = useRef<HTMLElement>(null);
    const viewportRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
    const tabletPanelRefs = useRef<(HTMLElement | null)[]>([]);
    const mobilePanelRefs = useRef<(HTMLElement | null)[]>([]);

    // Desktop: one pinned ScrollTrigger with explicit, centered project navigation.
    useEffect(() => {
        const pinSection = pinSectionRef.current;
        const viewport = viewportRef.current;
        const track = trackRef.current;
        if (!pinSection || !viewport || !track || publishedProjects.length === 0) return;

        const mm = gsap.matchMedia();

        mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
            let trigger: ScrollTrigger | null = null;
            let transitioning = false;
            let consumedWheelGesture = false;
            let accumulatedWheel = 0;
            let lastWheelDirection = 0;
            let wheelIdleTimer: ReturnType<typeof setTimeout> | undefined;

            const setIndex = (index: number) => {
                activeIndexRef.current = index;
                setActiveIndex((previous) => previous === index ? previous : index);
            };

            const updatePerspective = () => {
                const vpRect = viewport.getBoundingClientRect();
                const vpCenter = vpRect.left + vpRect.width / 2;

                panelRefs.current.forEach((panel, idx) => {
                    if (!panel) return;
                    const composition = panel.querySelector('article');
                    const parts = composition ? Array.from(composition.children) : [panel];
                    const rects = parts.map((part) => part.getBoundingClientRect());
                    const left = Math.min(...rects.map((rect) => rect.left));
                    const right = Math.max(...rects.map((rect) => rect.right));
                    const compositionCenter = (left + right) / 2;
                    const rawNorm = (compositionCenter - vpCenter) / Math.max(1, vpRect.width * 0.72);
                    const normalized = Math.max(-1.35, Math.min(1.35, rawNorm));
                    const absNorm = Math.abs(normalized);

                    const rotateY = -normalized * 10;
                    const scale = 1 - absNorm * 0.08;
                    const translateZ = -absNorm * 65;
                    const opacity = absNorm < 0.48 ? 1 : Math.max(0.1, 1 - absNorm * 0.82);

                    panel.style.transform = `translate3d(0, 0, ${translateZ.toFixed(1)}px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
                    panel.style.opacity = opacity.toFixed(3);
                });
            };

            const getCenteredX = (index: number) => {
                const panel = panelRefs.current[index];
                if (!panel) return Number(gsap.getProperty(track, 'x')) || 0;

                // Measure the slide without its neighbor-preview perspective transform.
                const transform = panel.style.transform;
                panel.style.transform = '';
                const composition = panel.querySelector('article');
                const compositionParts = composition ? Array.from(composition.children) : [panel];
                const partRects = compositionParts.map((part) => part.getBoundingClientRect());
                const compositionLeft = Math.min(...partRects.map((rect) => rect.left));
                const compositionRight = Math.max(...partRects.map((rect) => rect.right));
                panel.style.transform = transform;

                const currentX = Number(gsap.getProperty(track, 'x')) || 0;
                const viewportRect = viewport.getBoundingClientRect();
                const viewportCenter = viewportRect.left + viewport.clientWidth / 2;
                const compositionCenter = (compositionLeft + compositionRight) / 2;
                return currentX + viewportCenter - compositionCenter;
            };

            const centerProject = (index: number, immediate = false, onComplete?: () => void) => {
                const options = {
                    x: getCenteredX(index),
                    duration: immediate ? 0 : 0.68,
                    ease: 'power3.inOut',
                    onUpdate: updatePerspective,
                    onComplete,
                };
                if (immediate) gsap.set(track, { x: options.x });
                else gsap.to(track, options);
                updatePerspective();
            };

            const releaseWheelLockWhenIdle = () => {
                if (wheelIdleTimer) clearTimeout(wheelIdleTimer);
                wheelIdleTimer = setTimeout(() => {
                    if (transitioning) {
                        releaseWheelLockWhenIdle();
                        return;
                    }
                    consumedWheelGesture = false;
                    accumulatedWheel = 0;
                    lastWheelDirection = 0;
                }, 260);
            };

            const navigateTo = (nextIndex: number) => {
                if (transitioning || nextIndex < 0 || nextIndex >= publishedProjects.length) return;
                transitioning = true;
                centerProject(nextIndex, false, () => {
                    setIndex(nextIndex);
                    transitioning = false;
                    if (trigger) {
                        const step = window.innerHeight;
                        window.scrollTo(0, trigger.start + nextIndex * step);
                    }
                    updatePerspective();
                    releaseWheelLockWhenIdle();
                });
            };

            const handleWheel = (event: WheelEvent) => {
                if (!trigger?.isActive) return;
                const direction = Math.sign(event.deltaY);
                if (direction === 0) return;

                const currentIndex = activeIndexRef.current;
                const atFirstGoingBack = currentIndex === 0 && direction < 0;
                const atLastGoingForward = currentIndex === publishedProjects.length - 1 && direction > 0;

                if (atFirstGoingBack || atLastGoingForward) {
                    if (transitioning || consumedWheelGesture) {
                        event.preventDefault();
                        releaseWheelLockWhenIdle();
                        return;
                    }

                    if (atLastGoingForward) {
                        // Project 9 sits one full scroll step before the end. Only a fresh
                        // wheel gesture advances through the reserved release step.
                        event.preventDefault();
                        window.scrollTo(0, trigger.end + Math.max(80, Math.abs(event.deltaY)));
                    }
                    // At the first slide, native upward scrolling releases the pin naturally.
                    return;
                }

                event.preventDefault();
                releaseWheelLockWhenIdle();
                if (transitioning || consumedWheelGesture) return;

                const delta = event.deltaMode === WheelEvent.DOM_DELTA_LINE
                    ? event.deltaY * 16
                    : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
                        ? event.deltaY * window.innerHeight
                        : event.deltaY;
                if (lastWheelDirection !== direction) accumulatedWheel = 0;
                lastWheelDirection = direction;
                accumulatedWheel += Math.abs(delta);
                if (accumulatedWheel < 24) return;

                consumedWheelGesture = true;
                accumulatedWheel = 0;
                navigateTo(currentIndex + direction);
            };

            trigger = ScrollTrigger.create({
                    trigger: pinSection,
                    pin: true,
                    start: 'top top',
                    // One scroll step per project plus one explicit release step after #9.
                    end: () => `+=${Math.max(1, publishedProjects.length) * window.innerHeight}`,
                    invalidateOnRefresh: true,
                    anticipatePin: 1,
                    onEnter: (self) => {
                        setIndex(0);
                        centerProject(0, true);
                        window.scrollTo(0, self.start);
                    },
                    onEnterBack: (self) => {
                        const lastIndex = publishedProjects.length - 1;
                        setIndex(lastIndex);
                        centerProject(lastIndex, true);
                        window.scrollTo(0, self.end - window.innerHeight);
                    },
                    onLeaveBack: () => {
                        setIndex(0);
                        centerProject(0, true);
                    },
                });

            const onResize = () => {
                ScrollTrigger.refresh();
                requestAnimationFrame(() => {
                    if (!trigger?.isActive || transitioning) return;
                    centerProject(activeIndexRef.current, true);
                    window.scrollTo(0, trigger.start + activeIndexRef.current * window.innerHeight);
                });
            };

            window.addEventListener('wheel', handleWheel, { passive: false });
            window.addEventListener('resize', onResize);
            centerProject(activeIndexRef.current, true);

            const onLoad = () => ScrollTrigger.refresh();
            window.addEventListener('load', onLoad);
            document.fonts?.ready?.then(() => ScrollTrigger.refresh()).catch(() => {});

            return () => {
                window.removeEventListener('wheel', handleWheel);
                window.removeEventListener('resize', onResize);
                window.removeEventListener('load', onLoad);
                if (wheelIdleTimer) clearTimeout(wheelIdleTimer);
                trigger?.kill();
                gsap.killTweensOf(track);
                gsap.set(track, { clearProps: 'transform' });
                panelRefs.current.forEach((panel) => {
                    if (!panel) return;
                    panel.style.transform = '';
                    panel.style.opacity = '';
                });
            };
        });

        return () => {
            mm.revert();
        };
    }, [publishedProjects.length]);

    // Tablet and mobile keep native vertical scrolling; track the card nearest the viewport center.
    useEffect(() => {
        if (publishedProjects.length === 0) return;
        const cards = [...tabletPanelRefs.current, ...mobilePanelRefs.current];
        const updateVisibleCard = () => {
            const centerY = window.innerHeight / 2;
            let closestIndex = -1;
            let closestDistance = Infinity;
            for (let index = 0; index < publishedProjects.length; index += 1) {
                const tabletCard = tabletPanelRefs.current[index];
                const mobileCard = mobilePanelRefs.current[index];
                const card = tabletCard?.getClientRects().length ? tabletCard : mobileCard;
                if (!card || card.getClientRects().length === 0) continue;
                const rect = card.getBoundingClientRect();
                const distance = Math.abs(rect.top + rect.height / 2 - centerY);
                if (distance < closestDistance) {
                    closestDistance = distance;
                    closestIndex = index;
                }
            }
            if (closestIndex >= 0) setActiveIndex((prev) => prev === closestIndex ? prev : closestIndex);
        };
        const observer = new IntersectionObserver((entries) => {
            if (entries.some((entry) => entry.isIntersecting)) updateVisibleCard();
        }, { rootMargin: '-25% 0px -25% 0px', threshold: [0.2, 0.45, 0.7] });

        cards.forEach((card) => card && observer.observe(card));
        window.addEventListener('resize', updateVisibleCard);
        return () => {
            observer.disconnect();
            window.removeEventListener('resize', updateVisibleCard);
        };
    }, [publishedProjects.length]);

    // Reduced-motion fallback keeps the interaction native without creating a second pin.
    useEffect(() => {
        if (publishedProjects.length === 0) return;
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        if (!mediaQuery.matches) return;
        setActiveIndex(0);
    }, [publishedProjects.length]);

    const totalFormatted = String(publishedProjects.length).padStart(2, '0');
    const activeFormatted = String(activeIndex + 1).padStart(2, '0');
    return (
        <>
            {/* DESKTOP (>= 1024px) Pinned Horizontal Scroll Experience */}
            <section
                ref={pinSectionRef}
                aria-label="Selected work horizontal showcase"
                className="relative hidden h-svh w-full flex-col justify-between overflow-hidden bg-[#030503] pt-[var(--mdl-nav-height)] lg:flex"
            >
                {/* Minimal Top Progress HUD */}
                <div className="mdl-container relative z-20 flex flex-col gap-3 pt-6">
                    <div className="flex items-center justify-between gap-4">
                        <div className="flex items-baseline gap-4">
                            <span className="font-[Poppins] text-xs font-semibold tracking-[0.26em] text-[#A0A0A0] uppercase">
                                SELECTED WORK
                            </span>
                            <span className="font-mono text-sm tracking-wider" aria-live="polite">
                                <span className="font-semibold text-[#C6FF00]">{activeFormatted}</span>
                                <span className="mx-1.5 text-white/30">/</span>
                                <span className="text-[#A0A0A0]">{totalFormatted}</span>
                            </span>
                        </div>

                        <span className="font-[Poppins] text-[0.6875rem] font-medium tracking-[0.22em] text-[#A0A0A0] uppercase">
                            SCROLL TO EXPLORE →
                        </span>
                    </div>

                    <StoriesProgress count={publishedProjects.length} activeIndex={activeIndex} />
                </div>

                {/* Horizontal 3D Perspective Viewport & Track */}
                <div ref={viewportRef} className="mdl-horizontal-viewport relative flex min-h-0 flex-1 items-center overflow-hidden py-5 lg:py-8">
                    <div
                        ref={trackRef}
                        className="flex h-full items-center gap-[6vw] px-[6vw]"
                        style={{ width: 'max-content' }}
                    >
                        {publishedProjects.map((project, index) => (
                            <div
                                key={project.id}
                                ref={(el) => {
                                    panelRefs.current[index] = el;
                                }}
                                className="mdl-horizontal-panel flex h-full w-[88vw] max-w-[100rem] shrink-0 items-center"
                            >
                                <ProjectSlide
                                    project={project}
                                    index={index}
                                    onOpenCaseStudy={(p) => setSelectedProject({ project: p, index })}
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Subtle Bottom Index Line */}
                <div className="mdl-container relative z-20 flex items-center justify-between pb-6 text-[0.6875rem] tracking-[0.18em] text-[#A0A0A0] uppercase">
                    <span>{publishedProjects[activeIndex]?.title ?? ''}</span>
                    <span>{publishedProjects[activeIndex]?.projectType ?? ''}</span>
                </div>
            </section>

            {/* TABLET (768px–1023px): vertical editorial panels with full-size media */}
            <section
                aria-label="Selected work tablet showcase"
                className="relative hidden w-full bg-[#030503] py-14 md:block lg:hidden"
            >
                <div className="mdl-container mb-8 space-y-3">
                    <div className="flex items-center justify-between gap-4">
                        <div className="flex items-baseline gap-3">
                            <span className="font-[Poppins] text-xs font-semibold tracking-[0.22em] text-[#A0A0A0] uppercase">
                                SELECTED WORK
                            </span>
                            <span className="font-mono text-xs tracking-wider" aria-live="polite">
                                <span className="font-semibold text-[#C6FF00]">{activeFormatted}</span>
                                <span className="mx-1 text-white/30">/</span>
                                <span className="text-[#A0A0A0]">{totalFormatted}</span>
                            </span>
                        </div>
                        <span className="font-[Poppins] text-[0.6875rem] tracking-[0.18em] text-[#A0A0A0] uppercase">
                            SCROLL TO EXPLORE
                        </span>
                    </div>

                    <StoriesProgress count={publishedProjects.length} activeIndex={activeIndex} />
                </div>

                <div className="mdl-container grid gap-10">
                    {publishedProjects.map((project, index) => (
                        <div
                            key={`tablet-${project.id}`}
                            ref={(el) => { tabletPanelRefs.current[index] = el; }}
                            className="border border-white/10 bg-[#070907] p-6 lg:p-8"
                        >
                            <ProjectSlide
                                project={project}
                                index={index}
                                onOpenCaseStudy={(p) => setSelectedProject({ project: p, index })}
                            />
                        </div>
                    ))}
                </div>
            </section>

            {/* MOBILE (<768px): native vertical project cards, no pinned horizontal scroll */}
            <section
                aria-label="Selected work mobile showcase"
                className="relative w-full bg-[#030503] py-10 md:hidden"
            >
                <div className="mdl-container mb-6 space-y-3">
                    <div className="flex items-center justify-between gap-3">
                        <div className="flex items-baseline gap-3">
                            <span className="font-[Poppins] text-[0.65rem] font-semibold tracking-[0.18em] text-[#A0A0A0] uppercase">
                                SELECTED WORK
                            </span>
                            <span className="font-mono text-xs tracking-wider" aria-live="polite">
                                <span className="font-semibold text-[#C6FF00]">{activeFormatted}</span>
                                <span className="mx-1 text-white/30">/</span>
                                <span className="text-[#A0A0A0]">{totalFormatted}</span>
                            </span>
                        </div>
                        <span className="font-[Poppins] text-[0.6rem] tracking-[0.16em] text-[#A0A0A0] uppercase">
                            SELECTED WORK
                        </span>
                    </div>
                    <StoriesProgress count={publishedProjects.length} activeIndex={activeIndex} />
                </div>

                <div className="mdl-container grid gap-8">
                    {publishedProjects.map((project, index) => (
                        <article key={`mobile-${project.id}`} ref={(el) => { mobilePanelRefs.current[index] = el; }} className="border border-white/10 bg-[#070907] p-4">
                            <ProjectSlide
                                project={project}
                                index={index}
                                onOpenCaseStudy={(p) => setSelectedProject({ project: p, index })}
                            />
                        </article>
                    ))}
                </div>
            </section>

            {/* Next Section Transition — Normal Vertical Flow Resumes Cleanly After Pin Release */}
            <section
                aria-labelledby="work-closing-cta"
                className="relative w-full border-t border-white/10 bg-[#030503] py-20 sm:py-24 lg:py-28"
            >
                <div className="mdl-container flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
                    <div className="space-y-3">
                        <p className="font-[Poppins] text-xs font-semibold tracking-[0.24em] text-[#C6FF00] uppercase">
                            NEXT CHAPTER
                        </p>
                        <h2 id="work-closing-cta" className="mdl-work-cta-heading text-white uppercase">
                            Have a project in <span className="text-[#C6FF00]">mind?</span>
                        </h2>
                        <p className="font-[Poppins] text-base text-[#A0A0A0] sm:text-lg">
                            Let&apos;s turn your next idea into something real.
                        </p>
                    </div>

                    <a
                        href="#contact"
                        className="mdl-cta-button inline-flex min-h-12 shrink-0 items-center justify-center gap-2.5 px-7 py-3 uppercase focus-visible:ring-2 focus-visible:ring-[#C6FF00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#030503] focus-visible:outline-hidden"
                    >
                        <span>LET&apos;S BUILD SOMETHING</span>
                        <img
                            src="/images/hero/arrow-up-right.svg"
                            alt=""
                            aria-hidden="true"
                            width={13}
                            height={13}
                            className="mdl-cta-arrow block shrink-0"
                        />
                    </a>
                </div>
            </section>

            {/* Reusable Native <dialog> Case Study Modal */}
            <ProjectCaseStudyModal
                project={selectedProject?.project ?? null}
                projectIndex={selectedProject?.index ?? 0}
                onClose={() => setSelectedProject(null)}
            />
        </>
    );
}

export default WorkSection;
