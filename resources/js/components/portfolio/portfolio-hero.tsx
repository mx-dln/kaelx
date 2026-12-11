import { PortfolioHeroBackground } from '@/components/portfolio/portfolio-hero-background';
import { type HeroSettingData } from '@/types';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useMemo, useRef, useState } from 'react';

gsap.registerPlugin(ScrollTrigger);

interface PortfolioHeroProps {
    hero: HeroSettingData;
}

function parseStatValue(raw: string): { target: number; suffix: string } {
    const match = raw.trim().match(/^(\d+)(.*)$/);
    if (!match) return { target: 0, suffix: raw };
    return {
        target: Number.parseInt(match[1], 10),
        suffix: match[2] ?? '',
    };
}

const STAT_COUNT_DURATION_MS = 1500;

export function PortfolioHero({ hero }: PortfolioHeroProps) {
    const heroRef = useRef<HTMLElement>(null);
    const bgParallaxRef = useRef<HTMLDivElement>(null);
    const textParallaxRef = useRef<HTMLDivElement>(null);
    const portraitParallaxRef = useRef<HTMLDivElement>(null);
    const hasCountedRef = useRef(false);

    const expStat = useMemo(() => parseStatValue(hero.experience_value), [hero.experience_value]);
    const projStat = useMemo(() => parseStatValue(hero.projects_value), [hero.projects_value]);

    const [expCount, setExpCount] = useState<number>(() => {
        if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
            return expStat.target;
        }
        return 0;
    });
    const [projCount, setProjCount] = useState<number>(() => {
        if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
            return projStat.target;
        }
        return 0;
    });

    useEffect(() => {
        const heroEl = heroRef.current;
        if (!heroEl) return;

        if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
            hasCountedRef.current = true;
            setExpCount(expStat.target);
            setProjCount(projStat.target);
            return;
        }

        if (hasCountedRef.current) return;

        let rafId = 0;

        const startCount = () => {
            if (hasCountedRef.current) return;
            hasCountedRef.current = true;

            const startTime = performance.now();

            const tick = (now: number) => {
                const elapsed = now - startTime;
                const progress = Math.min(elapsed / STAT_COUNT_DURATION_MS, 1);
                // Cubic ease-out: fast initially, slowing near the final value
                const eased = 1 - Math.pow(1 - progress, 3);

                setExpCount(Math.round(eased * expStat.target));
                setProjCount(Math.round(eased * projStat.target));

                if (progress < 1) {
                    rafId = requestAnimationFrame(tick);
                } else {
                    setExpCount(expStat.target);
                    setProjCount(projStat.target);
                }
            };

            rafId = requestAnimationFrame(tick);
        };

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                    observer.disconnect();
                    startCount();
                }
            },
            { threshold: 0.15 },
        );

        observer.observe(heroEl);

        return () => {
            observer.disconnect();
            if (rafId) cancelAnimationFrame(rafId);
        };
    }, [expStat.target, projStat.target]);

    useEffect(() => {
        const heroEl = heroRef.current;
        if (!heroEl) return;

        const mm = gsap.matchMedia();

        // Desktop: pronounced scroll-driven parallax depth
        mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
            const ctx = gsap.context(() => {
                const trigger = {
                    trigger: heroEl,
                    start: 'top top',
                    end: 'bottom top',
                    scrub: 0.6,
                    invalidateOnRefresh: true,
                };

                if (bgParallaxRef.current) {
                    gsap.to(bgParallaxRef.current, { y: 190, ease: 'none', scrollTrigger: trigger });
                }
                if (textParallaxRef.current) {
                    gsap.to(textParallaxRef.current, { y: -115, opacity: 0.05, ease: 'none', scrollTrigger: trigger });
                }
                if (portraitParallaxRef.current) {
                    gsap.to(portraitParallaxRef.current, { y: 95, opacity: 0.25, ease: 'none', scrollTrigger: trigger });
                }
            }, heroEl);

            return () => ctx.revert();
        });

        // Tablet: balanced parallax intensity
        mm.add('(min-width: 768px) and (max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
            const ctx = gsap.context(() => {
                const trigger = {
                    trigger: heroEl,
                    start: 'top top',
                    end: 'bottom top',
                    scrub: 0.6,
                    invalidateOnRefresh: true,
                };

                if (bgParallaxRef.current) {
                    gsap.to(bgParallaxRef.current, { y: 120, ease: 'none', scrollTrigger: trigger });
                }
                if (textParallaxRef.current) {
                    gsap.to(textParallaxRef.current, { y: -70, opacity: 0.1, ease: 'none', scrollTrigger: trigger });
                }
                if (portraitParallaxRef.current) {
                    gsap.to(portraitParallaxRef.current, { y: 55, opacity: 0.4, ease: 'none', scrollTrigger: trigger });
                }
            }, heroEl);

            return () => ctx.revert();
        });

        // Mobile: noticeable background/text parallax (portrait stays anchored above ribbon)
        mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
            const ctx = gsap.context(() => {
                const trigger = {
                    trigger: heroEl,
                    start: 'top top',
                    end: 'bottom top',
                    scrub: 0.6,
                    invalidateOnRefresh: true,
                };

                if (bgParallaxRef.current) {
                    gsap.to(bgParallaxRef.current, { y: 70, ease: 'none', scrollTrigger: trigger });
                }
                if (textParallaxRef.current) {
                    gsap.to(textParallaxRef.current, { y: -42, opacity: 0.35, ease: 'none', scrollTrigger: trigger });
                }
            }, heroEl);

            return () => ctx.revert();
        });

        return () => mm.revert();
    }, []);
    const renderStatsCard = (extraClassName: string) => (
        <dl
            aria-label="Key career statistics"
            className={`grid min-h-[4.85rem] w-full max-w-[33.5rem] grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-[0.625rem] border border-[#303030] bg-[#191919]/90 px-4 py-3 text-left backdrop-blur-xs sm:min-h-[5.125rem] sm:gap-6 sm:px-8 sm:py-3.5 ${extraClassName}`}
        >
            <div className="flex items-center justify-center gap-2.5 sm:gap-3.5 md:justify-start">
                <dt className="mdl-hero-stat-label order-2 max-w-[5.75rem]">{hero.experience_label}</dt>
                <dd className="mdl-hero-stat-value order-1 inline-grid shrink-0 tabular-nums">
                    <span aria-hidden="true" className="invisible col-start-1 row-start-1">
                        {hero.experience_value}
                    </span>
                    <span className="col-start-1 row-start-1">
                        {expCount}
                        {expStat.suffix}
                    </span>
                </dd>
            </div>

            <div aria-hidden="true" className="flex h-[2.75rem] w-px shrink-0 items-center justify-center">
                <img
                    src="/images/hero/stats-divider.svg"
                    alt=""
                    width={45}
                    height={1}
                    className="block max-w-none shrink-0 rotate-90"
                />
            </div>

            <div className="flex items-center justify-center gap-2.5 sm:gap-3.5 md:justify-start">
                <dt className="mdl-hero-stat-label order-2 max-w-[5.75rem]">{hero.projects_label}</dt>
                <dd className="mdl-hero-stat-value order-1 inline-grid shrink-0 tabular-nums">
                    <span aria-hidden="true" className="invisible col-start-1 row-start-1">
                        {hero.projects_value}
                    </span>
                    <span className="col-start-1 row-start-1">
                        {projCount}
                        {projStat.suffix}
                    </span>
                </dd>
            </div>
        </dl>
    );

    return (
        <section
            ref={heroRef}
            id="home"
            aria-label="Introduction"
            className="relative isolate -mt-[var(--mdl-nav-height)] flex min-h-svh w-full overflow-hidden pt-[var(--mdl-nav-height)]"
        >
            <div ref={bgParallaxRef} className="pointer-events-none absolute inset-0 -z-10 will-change-transform">
                <PortfolioHeroBackground config={hero.background_config} />
            </div>

            <div className="mdl-container mdl-hero-stage relative z-10 flex flex-col justify-end gap-4 pt-4 pb-0 sm:gap-5 sm:pt-6 md:justify-center md:gap-0 md:pt-12 md:pb-16 lg:pt-14 lg:pb-20 xl:pb-24">
                {/* Left Column: Centered on mobile; left-aligned on tablet/desktop */}
                <div
                    ref={textParallaxRef}
                    className="mdl-hero-enter relative z-20 flex w-full flex-col items-center text-center will-change-transform md:max-w-[51%] md:items-start md:text-left lg:max-w-[56%] xl:max-w-[40rem]"
                >
                    {hero.eyebrow ? (
                        <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-[#C6A66B]/35 bg-[#C6A66B]/10 px-3.5 py-1">
                            <span className="size-2 rounded-full bg-[#C6A66B]" aria-hidden="true" />
                            <span className="font-[Poppins] text-xs font-medium tracking-[0.18em] text-[#DDC28D] uppercase">
                                {hero.eyebrow}
                            </span>
                        </div>
                    ) : null}

                    {/* Coherent 3-Part Layered Heading Composition */}
                    <h1 className="relative flex w-full flex-col items-center md:items-start">
                        <span className="relative inline-block max-w-full">
                            <span
                                data-text={hero.first_heading}
                                className="mdl-hero-display block uppercase select-text"
                            >
                                {hero.first_heading}{' '}
                            </span>
                        </span>

                        <span className="mdl-hero-script relative z-10 -mt-[0.5em] block pl-0 md:-ml-[0.22em]">
                            {hero.script_heading}{' '}
                        </span>

                        <span className="mdl-hero-reality relative z-10 mt-[0.02em] block uppercase">
                            {hero.main_heading}
                        </span>
                    </h1>

                    {/* Professional Designation */}
                    <p className="mdl-hero-designation mt-3.5 md:mt-4">{hero.designation}</p>

                    {/* Description */}
                    <p className="mdl-hero-description mx-auto mt-3 md:mx-0 md:mt-3.5">{hero.description}</p>

                    {/* Desktop/Tablet inline Statistics Card */}
                    {renderStatsCard('mt-6 hidden md:grid')}
                </div>

                {/* Right Column: Enlarged Portrait Anchored Flush to Bottom of Hero Section */}
                {hero.portrait_image ? (
                    <div
                        ref={portraitParallaxRef}
                        className="mdl-hero-portrait-enter pointer-events-none relative z-10 mt-0 flex w-full justify-center self-end will-change-transform md:absolute md:right-3 md:bottom-0 md:z-10 md:w-auto lg:right-2 xl:-right-2"
                    >
                        <img
                            src={hero.portrait_image}
                            alt={hero.portrait_alt}
                            width={1045}
                            height={1505}
                            fetchPriority="high"
                            decoding="async"
                            className="block h-auto w-[min(90vw,24.5rem)] object-contain object-bottom drop-shadow-[0_14px_32px_rgba(0,0,0,0.55)] sm:w-[26rem] md:h-[clamp(28rem,54svh,38rem)] md:w-auto md:max-w-[46vw] lg:h-[clamp(30rem,calc(100svh-var(--mdl-nav-height)-1.5rem),61.5rem)] lg:max-w-[47vw]"
                        />

                        {/* Mobile-only floating Statistics Card overlaid at the bottom of the portrait */}
                        {renderStatsCard(
                            'pointer-events-auto absolute inset-x-0 bottom-9 z-20 mx-auto w-[min(94%,23.5rem)] border-[#A98B55]/55 shadow-[0_14px_36px_rgba(0,0,0,0.72)] md:hidden',
                        )}
                    </div>
                ) : null}
            </div>
        </section>
    );
}
