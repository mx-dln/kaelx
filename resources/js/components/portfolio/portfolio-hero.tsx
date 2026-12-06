import { PortfolioHeroBackground } from '@/components/portfolio/portfolio-hero-background';
import { type HeroSettingData } from '@/types';

interface PortfolioHeroProps {
    hero: HeroSettingData;
}

const DEFAULT_HEADING_GRAPHIC = '/images/hero/michael-heading.png';

export function PortfolioHero({ hero }: PortfolioHeroProps) {
    const normalizedFirstHeading = hero.first_heading.trim().toUpperCase();
    const useHeadingGraphic =
        Boolean(hero.first_heading_image) &&
        (hero.first_heading_image !== DEFAULT_HEADING_GRAPHIC || normalizedFirstHeading === 'MICHAEL');

    const formattedDesignation = hero.designation.replace(/·/g, '•');

    return (
        <section
            id="home"
            aria-label="Introduction"
            className="relative isolate -mt-[var(--mdl-nav-height)] flex min-h-svh w-full overflow-hidden pt-[var(--mdl-nav-height)]"
        >
            <PortfolioHeroBackground config={hero.background_config} />

            <div className="mdl-container mdl-hero-stage relative z-10 flex flex-col justify-between pt-6 md:justify-center md:py-10 lg:py-8">
                {/* Left Column: Layered Typography, Designation, Description & Statistics */}
                <div className="mdl-hero-enter relative z-20 flex w-full flex-col items-start md:max-w-[51%] lg:max-w-[56%] xl:max-w-[40rem]">
                    {hero.eyebrow ? (
                        <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-[#c6ff00]/30 bg-[#c6ff00]/8 px-3.5 py-1">
                            <span className="size-2 rounded-full bg-[#c6ff00] shadow-[0_0_8px_#c6ff00]" aria-hidden="true" />
                            <span className="font-[Poppins] text-xs font-medium tracking-[0.18em] text-[#d8ff3e] uppercase">
                                {hero.eyebrow}
                            </span>
                        </div>
                    ) : null}

                    {/* Coherent 3-Part Layered Heading Composition */}
                    <h1 className="relative flex w-full flex-col items-start">
                        {useHeadingGraphic ? (
                            <>
                                <span className="sr-only">{hero.first_heading} </span>
                                <img
                                    src={hero.first_heading_image!}
                                    alt=""
                                    aria-hidden="true"
                                    width={806}
                                    height={275}
                                    decoding="async"
                                    className="block h-auto w-[min(88vw,21.5rem)] max-w-full object-contain select-none sm:w-[27rem] md:w-[clamp(22rem,34.5vw,39.5rem)]"
                                />
                            </>
                        ) : (
                            <span className="mdl-hero-display-fallback block uppercase select-none">
                                {hero.first_heading}{' '}
                            </span>
                        )}

                        <span className="mdl-hero-script relative z-10 -mt-[0.5em] block pl-0 sm:-ml-[0.22em]">
                            {hero.script_heading}{' '}
                        </span>

                        <span className="mdl-hero-reality relative z-10 mt-[0.02em] block uppercase">
                            {hero.main_heading}
                        </span>
                    </h1>

                    {/* Professional Designation */}
                    <p className="mdl-hero-designation mt-3 max-w-[15em] font-normal">
                        {formattedDesignation}
                    </p>

                    {/* Description */}
                    <p className="mdl-hero-description mt-3.5">
                        {hero.description}
                    </p>

                    {/* Statistics Frosted Card */}
                    <dl
                        aria-label="Key career statistics"
                        className="mt-6 grid min-h-[5.125rem] w-full max-w-[33.5rem] grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-[0.625rem] border border-white/14 bg-[#121612]/65 px-4 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md sm:gap-6 sm:px-8"
                    >
                        <div className="flex items-center gap-2.5 sm:gap-3.5">
                            <dt className="mdl-hero-stat-label order-2 max-w-[5.75rem]">{hero.experience_label}</dt>
                            <dd className="mdl-hero-stat-value order-1 shrink-0">{hero.experience_value}</dd>
                        </div>

                        <div
                            aria-hidden="true"
                            className="flex h-[2.75rem] w-px shrink-0 items-center justify-center"
                        >
                            <img
                                src="/images/hero/stats-divider.svg"
                                alt=""
                                width={45}
                                height={1}
                                className="block max-w-none shrink-0 rotate-90"
                            />
                        </div>

                        <div className="flex items-center gap-2.5 sm:gap-3.5">
                            <dt className="mdl-hero-stat-label order-2 max-w-[5.75rem]">{hero.projects_label}</dt>
                            <dd className="mdl-hero-stat-value order-1 shrink-0">{hero.projects_value}</dd>
                        </div>
                    </dl>
                </div>

                {/* Right Column: Enlarged Portrait Anchored Flush to Bottom of Hero Section */}
                {hero.portrait_image ? (
                    <div className="mdl-hero-portrait-enter pointer-events-none relative z-10 mt-6 flex w-full justify-center self-end md:absolute md:right-3 md:bottom-0 md:z-10 md:mt-0 md:w-auto lg:right-2 xl:-right-2">
                        <img
                            src={hero.portrait_image}
                            alt={hero.portrait_alt}
                            width={1045}
                            height={1505}
                            fetchPriority="high"
                            decoding="async"
                            className="block h-auto w-[min(84vw,23rem)] object-contain object-bottom drop-shadow-[0_14px_32px_rgba(0,0,0,0.55)] sm:w-[25rem] md:h-[clamp(28rem,54svh,38rem)] md:w-auto md:max-w-[46vw] lg:h-[clamp(38rem,calc(100svh-var(--mdl-nav-height)-0.5rem),61.5rem)] lg:max-w-[47vw]"
                        />
                    </div>
                ) : null}
            </div>
        </section>
    );
}
