import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef, useState } from 'react';

gsap.registerPlugin(ScrollTrigger);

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
}: TrustedByWorkSectionProps) {
    const [isPaused, setIsPaused] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);
    const ribbonARef = useRef<HTMLDivElement>(null);
    const ribbonBRef = useRef<HTMLDivElement>(null);

    const ribbonAItems = primaryStack.length > 0 ? primaryStack : DEFAULT_PRIMARY_TECH;
    const ribbonBItems = secondaryStack.length > 0 ? secondaryStack : DEFAULT_SECONDARY_TECH;

    useEffect(() => {
        const sectionEl = sectionRef.current;
        const ribbonA = ribbonARef.current;
        const ribbonB = ribbonBRef.current;
        if (!sectionEl || !ribbonA || !ribbonB) return;

        const mm = gsap.matchMedia();

        // Tablet & Desktop: smoothly animate diagonal ribbons into horizontal stacked rows on scroll
        mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
            const ctx = gsap.context(() => {
                const trigger = {
                    trigger: sectionEl,
                    start: 'top 82%',
                    end: 'top 22%',
                    scrub: 0.8,
                    invalidateOnRefresh: true,
                };

                gsap.to(ribbonA, {
                    rotation: 0,
                    yPercent: -50,
                    ease: 'none',
                    scrollTrigger: trigger,
                });

                gsap.to(ribbonB, {
                    rotation: 0,
                    yPercent: 50,
                    ease: 'none',
                    scrollTrigger: trigger,
                });
            }, sectionEl);

            return () => ctx.revert();
        });

        return () => mm.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            aria-label="Technology stack marquee"
            className={`relative z-30 -mt-7 w-full overflow-x-clip bg-transparent pb-0 md:-mt-16 lg:-mt-20 xl:-mt-24 ${
                isPaused ? 'mdl-marquee-paused' : ''
            }`}
        >
            {/* Seamless #080907 backdrop matching #work so no horizontal band appears beneath the ribbons */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-[42%] bottom-0 -z-10 bg-[#080907]"
            />

            {/* Keyboard-accessible pause control (visually hidden until focused) */}
            <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-1/2 focus:z-50 focus:-translate-x-1/2 focus:rounded-full focus:border focus:border-[#C6A66B] focus:bg-[#111111] focus:px-4 focus:py-1.5 focus:font-[Poppins] focus:text-xs focus:font-medium focus:tracking-wider focus:text-[#C6A66B] focus:uppercase"
            >
                {isPaused ? 'Play technology marquee' : 'Pause technology marquee'}
            </button>

            {/* Mobile: compact straight horizontal strips | Tablet/Desktop: thick crossing diagonal ribbons */}
            <div className="relative mx-auto flex w-full flex-col md:min-h-[14.5rem] md:flex-row md:items-center md:justify-center lg:min-h-[15.5rem] xl:min-h-[16.5rem]">
                {/* Ribbon A: Champagne Gold (#C6A66B), scrolling LEFT */}
                <div
                    ref={ribbonARef}
                    className="mdl-marquee-ribbon mdl-ribbon-a-diag relative z-10 flex min-h-[3.25rem] w-full items-center border-y border-[#DDC28D]/40 bg-[#C6A66B] py-3 will-change-transform md:absolute md:inset-x-[-12%] md:min-h-[5.5rem] md:w-auto md:py-6 lg:min-h-[6.5rem] lg:py-7 xl:min-h-[7.25rem] xl:py-8"
                    aria-label="Core languages and frameworks marquee"
                >
                    <div className="mdl-marquee-track mdl-marquee-track-left">
                        {[0, 1].map((dupIndex) => (
                            <ul
                                key={`gold-tech-${dupIndex}`}
                                aria-hidden={dupIndex === 1 ? 'true' : undefined}
                                className="flex shrink-0 items-center gap-7 pr-7 sm:gap-10 sm:pr-10 lg:gap-12 lg:pr-12"
                            >
                                {ribbonAItems.map((item, idx) => (
                                    <li
                                        key={`gold-${dupIndex}-${item.name}-${idx}`}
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
                                            <span className="mdl-ribbon-lime-label whitespace-nowrap text-[#111111] uppercase">
                                                {item.name}
                                            </span>
                                        </span>
                                        <span
                                            aria-hidden="true"
                                            className="size-2 shrink-0 rounded-full bg-[#111111]/60"
                                        />
                                    </li>
                                ))}
                            </ul>
                        ))}
                    </div>
                </div>

                {/* Ribbon B: Soft Black (#191919), scrolling RIGHT */}
                <div
                    ref={ribbonBRef}
                    className="mdl-marquee-ribbon mdl-ribbon-b-diag relative z-20 flex min-h-[3.25rem] w-full items-center border-y border-[#303030] bg-[#191919] py-3 will-change-transform md:absolute md:inset-x-[-12%] md:min-h-[5.5rem] md:w-auto md:py-6 md:shadow-[0_18px_42px_rgba(0,0,0,0.65)] lg:min-h-[6.5rem] lg:py-7 xl:min-h-[7.25rem] xl:py-8"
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
                                            <span className="mdl-ribbon-dark-label whitespace-nowrap text-[#F5F1E8] uppercase transition-colors duration-200 hover:text-[#DDC28D]">
                                                {item.name}
                                            </span>
                                        </span>
                                        <span
                                            aria-hidden="true"
                                            className="size-2 shrink-0 rounded-full bg-[#C6A66B]"
                                        />
                                    </li>
                                ))}
                            </ul>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default TrustedByWorkSection;
