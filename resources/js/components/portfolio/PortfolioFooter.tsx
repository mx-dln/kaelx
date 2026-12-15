import { type HeroSettingData } from '@/types';
import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { type MouseEvent } from 'react';

interface PortfolioFooterProps {
    hero: HeroSettingData;
}

const FOOTER_LINKS = [
    { label: 'HOME', href: '#home' },
    { label: 'WORK', href: '#work' },
    { label: 'SERVICES', href: '#services' },
    { label: 'ABOUT', href: '#about' },
    { label: 'CONTACT', href: '#contact' },
];

const SOCIAL_LINKS = [
    { label: 'GitHub', href: 'https://github.com/mx-dln', Icon: Github },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/michael-de-leon-888035283', Icon: Linkedin },
];

export function PortfolioFooter({ hero }: PortfolioFooterProps) {
    const handleAnchorClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
        if (!href.startsWith('#')) return;
        const targetId = href.slice(1);
        const targetEl = targetId ? document.getElementById(targetId) : null;
        if (targetEl) {
            event.preventDefault();
            const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
            targetEl.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
            window.history.replaceState(window.history.state, '', href);
        }
    };

    return (
        <footer className="mdl-footer-full relative z-20 border-t border-[#D9B36F]/20 pt-12 pb-9 sm:pt-14 sm:pb-10">
            <div className="mdl-container">
                {/* Top Information Row: Four Visual Areas */}
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10 lg:grid-cols-[1.2fr_0.8fr_1.35fr_0.8fr] lg:items-start lg:gap-0">
                    {/* Area 1: Brand */}
                    <div className="min-w-0 lg:pr-6 xl:pr-8">
                        <a
                            href="#home"
                            onClick={(e) => handleAnchorClick(e, '#home')}
                            aria-label={
                                hero.brand_descriptor
                                    ? `${hero.brand_name} — ${hero.brand_descriptor}`
                                    : hero.brand_name
                            }
                            className="inline-block focus-visible:ring-2 focus-visible:ring-[#D9B36F] focus-visible:outline-hidden"
                        >
                            {hero.brand_logo ? (
                                <img
                                    src={hero.brand_logo}
                                    alt=""
                                    aria-hidden="true"
                                    className="h-9 w-auto max-w-[13.5rem] object-contain object-left select-none"
                                />
                            ) : (
                                <span className="text-2xl font-extrabold tracking-tight text-[#F5F1E8] italic">
                                    {hero.brand_name}
                                </span>
                            )}
                        </a>

                        <p className="mt-4 max-w-[36ch] font-[Poppins] text-[13px] leading-[1.7] text-[#CFC9BC] sm:text-sm">
                            Designing and building digital solutions that turn ideas into reality.
                        </p>
                    </div>

                    {/* Area 2: Navigation */}
                    <nav
                        aria-label="Footer navigation"
                        className="min-w-0 lg:border-l lg:border-[#D9B36F]/18 lg:px-5 xl:px-8"
                    >
                        <p className="font-[Poppins] text-[11px] font-semibold tracking-[0.2em] text-[#D9B36F] uppercase">
                            Navigation
                        </p>
                        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2.5 font-[Poppins] text-xs font-medium tracking-[0.14em] uppercase lg:flex-col lg:gap-2.5">
                            {FOOTER_LINKS.map((item) => (
                                <li key={item.href}>
                                    <a
                                        href={item.href}
                                        onClick={(e) => handleAnchorClick(e, item.href)}
                                        className="text-[#F5F1E8]/85 transition-colors hover:text-[#D9B36F]"
                                    >
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Area 3: Contact */}
                    <div className="min-w-0 lg:border-l lg:border-[#D9B36F]/18 lg:px-5 xl:px-8">
                        <p className="font-[Poppins] text-[11px] font-semibold tracking-[0.2em] text-[#D9B36F] uppercase">
                            Contact
                        </p>

                        <div className="mt-4 inline-flex items-center gap-2 font-[Poppins] text-xs font-medium text-[#F5F1E8]">
                            <span
                                aria-hidden="true"
                                className="size-2 shrink-0 rounded-full bg-[#D9B36F] shadow-[0_0_8px_rgba(217,179,111,0.75)]"
                            />
                            <span>Available for projects</span>
                        </div>

                        <p className="mt-3.5 font-[Poppins] text-xs sm:text-[13px]">
                            <a
                                href="mailto:michaeld000021@gmail.com"
                                className="inline-flex items-center gap-2 font-medium text-[#F5F1E8] transition-colors hover:text-[#D9B36F]"
                            >
                                <Mail className="size-4 shrink-0 text-[#D9B36F]" aria-hidden="true" />
                                <span>michaeld000021@gmail.com</span>
                            </a>
                        </p>
                    </div>

                    {/* Area 4: Social Links */}
                    <div className="min-w-0 lg:border-l lg:border-[#D9B36F]/18 lg:pl-5 xl:pl-8">
                        <p className="font-[Poppins] text-[11px] font-semibold tracking-[0.2em] text-[#D9B36F] uppercase">
                            Social
                        </p>
                        <ul className="mt-4 flex flex-wrap items-center gap-5 font-[Poppins] text-xs font-medium tracking-[0.08em] uppercase lg:flex-col lg:items-start lg:gap-3">
                            {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                                <li key={label}>
                                    <a
                                        href={href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 text-[#CFC9BC] transition-colors hover:text-[#D9B36F]"
                                    >
                                        <Icon className="size-4 shrink-0 text-[#D9B36F]" aria-hidden="true" />
                                        <span>{label}</span>
                                        <ArrowUpRight className="size-3.5 text-[#D9B36F]/80" aria-hidden="true" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Refined Signature MICHAEL DE LEON Centerpiece */}
                <div className="mt-9 py-2 sm:mt-10 sm:py-3 lg:mt-11 lg:py-4">
                    <div className="mdl-footer-wordmark-wrap" aria-hidden="true">
                        <span className="mdl-footer-wordmark">MICHAEL DE LEON</span>
                    </div>
                </div>

                {/* Bottom Copyright Row */}
                <div className="mt-4 flex flex-col items-start justify-between gap-2 border-t border-[#D9B36F]/30 pt-6 font-[Poppins] text-xs text-[#8E887E] sm:flex-row sm:items-center">
                    <p>&copy; 2026 Michael P. De Leon. All rights reserved.</p>
                    <p>Designed &amp; Developed by Michael De Leon.</p>
                </div>
            </div>
        </footer>
    );
}

export default PortfolioFooter;
