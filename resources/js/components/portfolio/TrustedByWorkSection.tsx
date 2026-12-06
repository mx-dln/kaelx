import { useState } from 'react';

export type TechStackItem = {
    name: string;
    logoSrc: string;
    alt?: string;
};

export interface TrustedByWorkSectionProps {
    primaryStack?: TechStackItem[];
    secondaryStack?: TechStackItem[];
    headingPrefix?: string;
    headingAccent?: string;
}

const DEFAULT_PRIMARY_TECH: TechStackItem[] = [
    { name: 'LARAVEL', logoSrc: '/images/tech/laravel.svg' },
    { name: 'REACT', logoSrc: '/images/tech/react.svg' },
    { name: 'TYPESCRIPT', logoSrc: '/images/tech/typescript.svg' },
    { name: 'PHP', logoSrc: '/images/tech/php.svg' },
    { name: 'TAILWIND CSS', logoSrc: '/images/tech/tailwindcss.svg' },
    { name: 'JAVASCRIPT', logoSrc: '/images/tech/javascript.svg' },
    { name: 'LIVEWIRE', logoSrc: '/images/tech/livewire.svg' },
    { name: 'FILAMENT', logoSrc: '/images/tech/filament.svg' },
    { name: 'NODE.JS', logoSrc: '/images/tech/nodejs.svg' },
    { name: 'VITE', logoSrc: '/images/tech/vite.svg' },
    { name: 'MYSQL', logoSrc: '/images/tech/mysql.svg' },
    { name: 'PYTHON', logoSrc: '/images/tech/python.svg' },
];

const DEFAULT_SECONDARY_TECH: TechStackItem[] = [
    { name: 'WORDPRESS', logoSrc: '/images/tech/color/wordpress.svg' },
    { name: 'FIGMA', logoSrc: '/images/tech/color/figma.svg' },
    { name: 'SHOPIFY', logoSrc: '/images/tech/color/shopify.svg' },
    { name: 'GOHIGHLEVEL', logoSrc: '/images/tech/color/gohighlevel.svg' },
    { name: 'ELEMENTOR', logoSrc: '/images/tech/color/elementor.svg' },
    { name: 'DIVI', logoSrc: '/images/tech/color/divi.svg' },
    { name: 'FLUTTER', logoSrc: '/images/tech/color/flutter.svg' },
    { name: 'FLASK', logoSrc: '/images/tech/color/flask.svg' },
    { name: 'HTML5', logoSrc: '/images/tech/color/html5.svg' },
    { name: 'CSS3', logoSrc: '/images/tech/color/css3.svg' },
    { name: 'MAILCHIMP', logoSrc: '/images/tech/color/mailchimp.svg' },
    { name: 'KLAVIYO', logoSrc: '/images/tech/color/klaviyo.svg' },
];

export function TrustedByWorkSection({
    primaryStack = DEFAULT_PRIMARY_TECH,
    secondaryStack = DEFAULT_SECONDARY_TECH,
    headingPrefix = 'MY',
    headingAccent = 'WORK',
}: TrustedByWorkSectionProps) {
    const [isPaused, setIsPaused] = useState(false);

    const ribbonAItems = primaryStack.length > 0 ? primaryStack : DEFAULT_PRIMARY_TECH;
    const ribbonBItems = secondaryStack.length > 0 ? secondaryStack : DEFAULT_SECONDARY_TECH;

    return (
        <section
            aria-label="Technology stack marquee and work introduction"
            className={`relative z-30 -mt-12 w-full overflow-x-clip bg-transparent pb-16 sm:-mt-20 sm:pb-20 lg:-mt-[9.5rem] lg:pb-24 xl:-mt-[10.5rem] ${
                isPaused ? 'mdl-marquee-paused' : ''
            }`}
        >
            {/* Solid dark backdrop strictly below the hero seam so portrait & ASCII remain untouched above the ribbons */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-[48%] bottom-0 -z-10 bg-[#030503]"
            />

            {/* Keyboard-accessible pause control (visually hidden until focused) */}
            <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-1/2 focus:z-50 focus:-translate-x-1/2 focus:rounded-full focus:border focus:border-[#C6FF00] focus:bg-[#030503] focus:px-4 focus:py-1.5 focus:font-[Poppins] focus:text-xs focus:font-medium focus:tracking-wider focus:text-[#C6FF00] focus:uppercase"
            >
                {isPaused ? 'Play technology marquee' : 'Pause technology marquee'}
            </button>

            {/* Thick Crossing Diagonal Technology Ribbons — overlapping and hiding the bottom portrait edge */}
            <div className="relative mx-auto flex min-h-[12.5rem] w-full items-center justify-center sm:min-h-[16.5rem] lg:min-h-[21rem] xl:min-h-[23rem]">
                {/* Ribbon A: Neon Lime (#A8E600), thick 104–116px desktop ribbon, tilted upward left-to-right, scrolling LEFT */}
                <div
                    className="mdl-marquee-ribbon mdl-marquee-mask absolute inset-x-[-10%] z-10 flex min-h-[4.25rem] -translate-y-7 -rotate-[2deg] items-center border-y border-[#E5FF75]/40 bg-[#A8E600] py-4 shadow-[0_14px_40px_rgba(168,230,0,0.18)] sm:min-h-[5.5rem] sm:translate-y-0 sm:-rotate-[2.8deg] sm:py-6 lg:min-h-[6.5rem] lg:-rotate-[3.5deg] lg:py-7 xl:min-h-[7.25rem] xl:py-8"
                    aria-label="Core languages and frameworks marquee"
                >
                    <div className="mdl-marquee-track mdl-marquee-track-left">
                        {[0, 1].map((dupIndex) => (
                            <ul
                                key={`lime-tech-${dupIndex}`}
                                aria-hidden={dupIndex === 1 ? 'true' : undefined}
                                className="flex shrink-0 items-center gap-7 pr-7 sm:gap-10 sm:pr-10 lg:gap-12 lg:pr-12"
                            >
                                {ribbonAItems.map((item, idx) => (
                                    <li
                                        key={`lime-${dupIndex}-${item.name}-${idx}`}
                                        className="flex shrink-0 items-center gap-7 sm:gap-10 lg:gap-12"
                                    >
                                        <span className="flex items-center gap-3 transition-transform duration-200 hover:scale-[1.04] sm:gap-3.5 lg:gap-4">
                                            <img
                                                src={item.logoSrc}
                                                alt={dupIndex === 0 ? (item.alt ?? `${item.name} logo`) : ''}
                                                width={40}
                                                height={40}
                                                loading="lazy"
                                                decoding="async"
                                                className="size-7 shrink-0 object-contain sm:size-8 lg:size-9 xl:size-10"
                                            />
                                            <span className="mdl-ribbon-lime-label whitespace-nowrap text-[#080B05] uppercase">
                                                {item.name}
                                            </span>
                                        </span>
                                        <span
                                            aria-hidden="true"
                                            className="size-2 shrink-0 rounded-full bg-[#080B05]/55"
                                        />
                                    </li>
                                ))}
                            </ul>
                        ))}
                    </div>
                </div>

                {/* Ribbon B: Dark Charcoal (#111311), subtle lime border, thick 104–116px desktop ribbon, scrolling RIGHT */}
                <div
                    className="mdl-marquee-ribbon mdl-marquee-mask absolute inset-x-[-10%] z-20 flex min-h-[4.25rem] translate-y-7 rotate-[2.4deg] items-center border-y border-[#C6FF00]/30 bg-[#111311] py-4 shadow-[0_18px_42px_rgba(0,0,0,0.82)] sm:min-h-[5.5rem] sm:translate-y-0 sm:rotate-[3.6deg] sm:py-6 lg:min-h-[6.5rem] lg:rotate-[4.5deg] lg:py-7 xl:min-h-[7.25rem] xl:py-8"
                    aria-label="CMS, design, and marketing platforms marquee"
                >
                    <div className="mdl-marquee-track mdl-marquee-track-right">
                        {[0, 1].map((dupIndex) => (
                            <ul
                                key={`dark-tech-${dupIndex}`}
                                aria-hidden={dupIndex === 1 ? 'true' : undefined}
                                className="flex shrink-0 items-center gap-7 pr-7 sm:gap-10 sm:pr-10 lg:gap-12 lg:pr-12"
                            >
                                {ribbonBItems.map((item, idx) => (
                                    <li
                                        key={`dark-${dupIndex}-${item.name}-${idx}`}
                                        className="flex shrink-0 items-center gap-7 sm:gap-10 lg:gap-12"
                                    >
                                        <span className="flex items-center gap-3 transition-transform duration-200 hover:scale-[1.04] sm:gap-3.5 lg:gap-4">
                                            <img
                                                src={item.logoSrc}
                                                alt={dupIndex === 0 ? (item.alt ?? `${item.name} logo`) : ''}
                                                width={40}
                                                height={40}
                                                loading="lazy"
                                                decoding="async"
                                                className="size-7 shrink-0 object-contain sm:size-8 lg:size-9 xl:size-10"
                                            />
                                            <span className="mdl-ribbon-dark-label whitespace-nowrap text-[#E6EAE6] uppercase transition-colors duration-200 hover:text-white">
                                                {item.name}
                                            </span>
                                        </span>
                                        <span
                                            aria-hidden="true"
                                            className="size-2 shrink-0 rounded-full bg-[#C6FF00] shadow-[0_0_10px_rgba(198,255,0,0.8)]"
                                        />
                                    </li>
                                ))}
                            </ul>
                        ))}
                    </div>
                </div>
            </div>

            {/* Framed OUR WORK Heading — Directly After Ribbons */}
            <div
                id="work"
                className="mdl-container relative z-30 mt-10 flex scroll-mt-[calc(var(--mdl-nav-height)+1.5rem)] flex-col items-center sm:mt-14 lg:mt-16"
            >
                <div className="flex w-full items-center gap-4 sm:gap-6">
                    <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-transparent to-white/20" />
                    <div className="flex flex-col items-center">
                        <span className="mb-2 font-mono text-xs tracking-[0.3em] text-[#C6FF00] uppercase">( Portfolio )</span>
                        <h2 className="mdl-work-heading relative uppercase select-none">
                            <span className="text-white">{headingPrefix} </span>
                            <span
                                className="text-transparent"
                                style={{ WebkitTextStroke: '1.5px #C6FF00' }}
                            >
                                {headingAccent}
                            </span>
                            <span aria-hidden="true" className="absolute -right-4 top-1 size-2.5 bg-[#C6FF00] sm:-right-5 sm:size-3" />
                        </h2>
                    </div>
                    <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-l from-transparent to-white/20" />
                </div>
            </div>
        </section>
    );
}

export default TrustedByWorkSection;
