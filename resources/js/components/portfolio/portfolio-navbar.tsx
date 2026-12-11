import { StaggeredMenu } from '@/components/StaggeredMenu';
import { type HeroNavigationLink, type HeroSettingData } from '@/types';
import { Briefcase, Home, Layers, Mail, Menu, User, X } from 'lucide-react';
import { type MouseEvent, useEffect, useMemo, useRef, useState } from 'react';

function getMobileNavIcon(href: string, label: string) {
    const key = `${href} ${label}`.toLowerCase();
    if (key.includes('work')) return Briefcase;
    if (key.includes('service')) return Layers;
    if (key.includes('about')) return User;
    if (key.includes('contact')) return Mail;
    return Home;
}

interface PortfolioNavbarProps {
    hero: HeroSettingData;
}

const DEFAULT_FIGMA_LOGO = '/images/hero/mdl-logo.png';

export function PortfolioNavbar({ hero }: PortfolioNavbarProps) {
    const navLinks = useMemo<HeroNavigationLink[]>(() => {
        const filtered = hero.navigation_links.filter(
            (link) => link.href.toLowerCase() !== '#lab' && link.label.trim().toUpperCase() !== 'LAB',
        );
        const hasContact = filtered.some(
            (link) => link.href.toLowerCase() === '#contact' || link.label.trim().toUpperCase() === 'CONTACT',
        );
        return hasContact ? filtered : [...filtered, { label: 'CONTACT', href: '#contact' }];
    }, [hero.navigation_links]);

    const [activeHref, setActiveHref] = useState<string>(() => {
        if (typeof window !== 'undefined' && window.location.hash) {
            return window.location.hash;
        }
        return navLinks[0]?.href ?? '#home';
    });
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const mobileTriggerRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const onScroll = () => {
            setIsScrolled(window.scrollY > 24);
        };

        const onHashChange = () => {
            if (window.location.hash) {
                setActiveHref(window.location.hash);
            }
        };

        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('hashchange', onHashChange);

        const sectionIds = navLinks
            .map((link) => (link.href.startsWith('#') ? link.href.slice(1) : ''))
            .filter(Boolean);
        const sections = sectionIds
            .map((id) => document.getElementById(id))
            .filter((el): el is HTMLElement => el !== null);

        const observer =
            sections.length > 0
                ? new IntersectionObserver(
                      (entries) => {
                          const visible = entries
                              .filter((entry) => entry.isIntersecting)
                              .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
                          if (visible[0]?.target.id) {
                              setActiveHref(`#${visible[0].target.id}`);
                          }
                      },
                      { rootMargin: '-35% 0px -45% 0px', threshold: [0, 0.25, 0.5] },
                  )
                : null;

        sections.forEach((section) => observer?.observe(section));

        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('hashchange', onHashChange);
            observer?.disconnect();
        };
    }, [navLinks]);

    const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, href: string, closeSheet = false) => {
        if (closeSheet) {
            setMobileOpen(false);
        }

        if (!href.startsWith('#')) {
            return;
        }

        setActiveHref(href);

        const targetId = href.slice(1);
        const targetEl = targetId ? document.getElementById(targetId) : null;

        if (targetEl) {
            event.preventDefault();
            const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            const performScroll = () => {
                targetEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
                window.history.replaceState(window.history.state, '', href);
            };

            if (closeSheet) {
                document.documentElement.style.overflow = '';
                document.body.style.overflow = '';
                requestAnimationFrame(performScroll);
            } else {
                performScroll();
            }
        }
    };

    const isDefaultFigmaLogo = hero.brand_logo === DEFAULT_FIGMA_LOGO;
    const accessibleBrandLabel = hero.brand_descriptor
        ? `${hero.brand_name} — ${hero.brand_descriptor}`
        : hero.brand_name;

    return (
        <header
            className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
                isScrolled
                    ? 'border-b border-[#303030] bg-[#111111]/92 backdrop-blur-md'
                    : 'bg-[#111111]/55 backdrop-blur-[2px]'
            }`}
        >
            <div className="mdl-container flex min-h-[var(--mdl-nav-height)] items-center justify-between gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr]">
                {/* Left: MDL Brand Lockup */}
                <a
                    href="#home"
                    onClick={(e) => handleNavClick(e, '#home')}
                    aria-label={accessibleBrandLabel}
                    className="group inline-flex shrink-0 items-center justify-self-start rounded-xs focus-visible:ring-2 focus-visible:ring-[#C6A66B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111111] focus-visible:outline-hidden"
                >
                    {hero.brand_logo ? (
                        isDefaultFigmaLogo ? (
                            <span className="relative block h-[2.125rem] w-[11.75rem] overflow-hidden sm:h-[2.5rem] sm:w-[13.75rem] xl:h-[2.625rem] xl:w-[14.4375rem]">
                                <img
                                    src={hero.brand_logo}
                                    alt=""
                                    aria-hidden="true"
                                    className="h-full w-full object-contain object-left select-none"
                                />
                            </span>
                        ) : (
                            <span className="inline-flex items-center gap-3">
                                <img
                                    src={hero.brand_logo}
                                    alt=""
                                    aria-hidden="true"
                                    className="h-9 w-auto max-w-[10rem] object-contain sm:h-10"
                                />
                                {hero.brand_descriptor && (
                                    <span className="hidden border-l border-[#C6A66B] pl-3 text-xs font-medium tracking-[0.18em] text-[#F5F1E8]/90 uppercase sm:inline-block">
                                        {hero.brand_descriptor}
                                    </span>
                                )}
                            </span>
                        )
                    ) : (
                        <span className="inline-flex items-center gap-3">
                            <span className="text-2xl font-extrabold tracking-tight text-[#F5F1E8] italic">
                                {hero.brand_name.slice(0, -1)}
                                <span className="text-[#C6A66B]">{hero.brand_name.slice(-1)}</span>
                            </span>
                            {hero.brand_descriptor && (
                                <span className="border-l border-[#C6A66B] pl-3 text-[0.6875rem] leading-tight font-medium tracking-[0.2em] text-[#F5F1E8]/90 uppercase">
                                    {hero.brand_descriptor}
                                </span>
                            )}
                        </span>
                    )}
                    <span className="sr-only">{accessibleBrandLabel}</span>
                </a>

                {/* Center: Desktop Primary Navigation */}
                <nav aria-label="Primary" className="hidden justify-self-center lg:block">
                    <ul className="flex items-center gap-7 xl:gap-9">
                        {navLinks.map((link: HeroNavigationLink, index: number) => {
                            const isActive =
                                activeHref.toLowerCase() === link.href.toLowerCase() ||
                                (!activeHref && index === 0);

                            return (
                                <li key={`${link.label}-${link.href}-${index}`}>
                                    <a
                                        href={link.href}
                                        aria-current={isActive ? 'page' : undefined}
                                        onClick={(e) => handleNavClick(e, link.href)}
                                        className="mdl-nav-link inline-block py-1 uppercase focus-visible:ring-2 focus-visible:ring-[#C6A66B] focus-visible:ring-offset-4 focus-visible:ring-offset-[#111111] focus-visible:outline-hidden"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                {/* Right: Desktop CTA + Mobile Hamburger Menu */}
                <div className="flex items-center gap-3 justify-self-end">
                    <a
                        href={hero.cta_destination}
                        onClick={(e) => handleNavClick(e, hero.cta_destination)}
                        className="mdl-cta-button hidden min-w-[11rem] items-center justify-center gap-2.5 uppercase focus-visible:ring-2 focus-visible:ring-[#C6A66B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111111] focus-visible:outline-hidden lg:inline-flex"
                    >
                        <span>{hero.cta_label}</span>
                        <img
                            src="/images/hero/arrow-up-right.svg"
                            alt=""
                            aria-hidden="true"
                            width={13}
                            height={13}
                            className="mdl-cta-arrow block shrink-0"
                        />
                    </a>

                    <button
                        ref={mobileTriggerRef}
                        type="button"
                        aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                        aria-expanded={mobileOpen}
                        aria-controls="mdl-mobile-staggered-menu"
                        onClick={() => setMobileOpen((prev) => !prev)}
                        className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-md border border-[#303030] bg-[#191919] text-[#F5F1E8] transition hover:border-[#C6A66B] hover:text-[#DDC28D] focus-visible:ring-2 focus-visible:ring-[#C6A66B] focus-visible:outline-hidden lg:hidden"
                    >
                        <Menu className="size-5" aria-hidden="true" />
                    </button>

                    <StaggeredMenu
                        open={mobileOpen}
                        onClose={() => setMobileOpen(false)}
                        triggerRef={mobileTriggerRef}
                        colors={['#14120E', '#1F1A12']}
                        header={
                            <div className="flex items-center justify-between gap-4 pb-7">
                                <div className="flex items-center">
                                    {hero.brand_logo ? (
                                        <img
                                            src={hero.brand_logo}
                                            alt={accessibleBrandLabel}
                                            className="h-8 w-auto max-w-[12.5rem] object-contain object-left select-none"
                                        />
                                    ) : (
                                        <span className="inline-flex items-center gap-2.5">
                                            <span className="text-xl font-extrabold tracking-tight text-[#F5F1E8] italic">
                                                {hero.brand_name.slice(0, -1)}
                                                <span className="text-[#C6A66B]">{hero.brand_name.slice(-1)}</span>
                                            </span>
                                            {hero.brand_descriptor ? (
                                                <span className="border-l border-[#C6A66B] pl-2.5 text-[10px] leading-tight font-medium tracking-[0.18em] text-[#F5F1E8]/90 uppercase">
                                                    {hero.brand_descriptor}
                                                </span>
                                            ) : null}
                                        </span>
                                    )}
                                </div>

                                <button
                                    type="button"
                                    aria-label="Close navigation menu"
                                    onClick={() => setMobileOpen(false)}
                                    className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-md border border-[#303030] bg-[#161614] text-[#F5F1E8]/85 transition-colors hover:border-[#C6A66B] hover:text-[#C6A66B] focus-visible:ring-2 focus-visible:ring-[#C6A66B] focus-visible:outline-hidden"
                                >
                                    <X className="size-4" aria-hidden="true" />
                                </button>
                            </div>
                        }
                        footer={
                            <a
                                href={hero.cta_destination}
                                onClick={(e) => handleNavClick(e, hero.cta_destination, true)}
                                className="mdl-cta-button flex min-h-[3rem] w-full items-center justify-center gap-2.5 rounded-md uppercase focus-visible:ring-2 focus-visible:ring-[#C6A66B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080807] focus-visible:outline-hidden"
                            >
                                <span>{hero.cta_label}</span>
                                <img
                                    src="/images/hero/arrow-up-right.svg"
                                    alt=""
                                    aria-hidden="true"
                                    width={13}
                                    height={13}
                                    className="mdl-cta-arrow block shrink-0"
                                />
                            </a>
                        }
                    >
                        <nav aria-label="Mobile Primary">
                            <ul className="flex flex-col gap-1.5">
                                {navLinks.map((link: HeroNavigationLink, index: number) => {
                                    const isActive =
                                        activeHref.toLowerCase() === link.href.toLowerCase() ||
                                        (!activeHref && index === 0);
                                    const NavIcon = getMobileNavIcon(link.href, link.label);

                                    return (
                                        <li key={`mobile-${link.label}-${index}`} className="mdl-sm-item-wrap">
                                            <a
                                                href={link.href}
                                                aria-current={isActive ? 'page' : undefined}
                                                onClick={(e) => handleNavClick(e, link.href, true)}
                                                className={`mdl-sm-item-label min-h-[3.125rem] rounded-lg border px-4 py-3 font-[Poppins] text-[15px] font-semibold tracking-[0.1em] uppercase transition-colors ${
                                                    isActive
                                                        ? 'border-[#D8B56D]/55 bg-[#D8B56D]/10 text-[#D8B56D]'
                                                        : 'border-transparent text-[#F5F1E8] hover:bg-[#151412] hover:text-[#D8B56D]'
                                                }`}
                                            >
                                                <NavIcon
                                                    className={`size-[18px] shrink-0 stroke-[1.75] ${
                                                        isActive ? 'text-[#D8B56D]' : 'text-[#F5F1E8]/80'
                                                    }`}
                                                    aria-hidden="true"
                                                />
                                                <span>{link.label}</span>
                                            </a>
                                        </li>
                                    );
                                })}
                            </ul>
                        </nav>
                    </StaggeredMenu>
                </div>
            </div>
        </header>
    );
}
