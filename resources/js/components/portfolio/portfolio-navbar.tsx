import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { type HeroNavigationLink, type HeroSettingData } from '@/types';
import { Briefcase, FlaskConical, Home, Layers, Menu, User, X } from 'lucide-react';
import { type MouseEvent, useEffect, useState } from 'react';

function getMobileNavIcon(href: string, label: string) {
    const key = `${href} ${label}`.toLowerCase();
    if (key.includes('work')) return Briefcase;
    if (key.includes('service')) return Layers;
    if (key.includes('lab')) return FlaskConical;
    if (key.includes('about')) return User;
    return Home;
}

interface PortfolioNavbarProps {
    hero: HeroSettingData;
}

const DEFAULT_FIGMA_LOGO = '/images/hero/mdl-logo.png';

export function PortfolioNavbar({ hero }: PortfolioNavbarProps) {
    const [activeHref, setActiveHref] = useState<string>(() => {
        if (typeof window !== 'undefined' && window.location.hash) {
            return window.location.hash;
        }
        return hero.navigation_links[0]?.href ?? '#home';
    });
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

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

        const sectionIds = hero.navigation_links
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
    }, [hero.navigation_links]);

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
            targetEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
            window.history.replaceState(window.history.state, '', href);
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
                        {hero.navigation_links.map((link: HeroNavigationLink, index: number) => {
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

                    <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                        <SheetTrigger asChild>
                            <button
                                type="button"
                                aria-label="Open navigation menu"
                                className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-md border border-[#303030] bg-[#191919] text-[#F5F1E8] transition hover:border-[#C6A66B] hover:text-[#DDC28D] focus-visible:ring-2 focus-visible:ring-[#C6A66B] focus-visible:outline-hidden lg:hidden"
                            >
                                <Menu className="size-5" aria-hidden="true" />
                            </button>
                        </SheetTrigger>
                        <SheetContent
                            side="right"
                            className="flex max-h-[100dvh] w-[86vw] max-w-[440px] flex-col justify-between overflow-y-auto border-l border-[#303030] bg-[#0D0D0C] px-6 pt-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))] text-[#F5F1E8] shadow-2xl sm:max-w-[440px] motion-reduce:animate-none motion-reduce:transition-none [&>button:last-child]:hidden"
                        >
                            <div>
                                {/* Header: MDL | MICHAEL DE LEON Logo + Close Button */}
                                <SheetHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-7 text-left">
                                    <SheetTitle className="flex items-center">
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
                                    </SheetTitle>

                                    <SheetClose asChild>
                                        <button
                                            type="button"
                                            aria-label="Close navigation menu"
                                            className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-md border border-[#303030] bg-[#161614] text-[#F5F1E8]/85 transition-colors hover:border-[#C6A66B] hover:text-[#C6A66B] focus-visible:ring-2 focus-visible:ring-[#C6A66B] focus-visible:outline-hidden"
                                        >
                                            <X className="size-4" aria-hidden="true" />
                                        </button>
                                    </SheetClose>

                                    <SheetDescription className="sr-only">
                                        Portfolio primary navigation links
                                    </SheetDescription>
                                </SheetHeader>

                                {/* Navigation Links */}
                                <nav aria-label="Mobile Primary">
                                    <ul className="flex flex-col gap-1.5">
                                        {hero.navigation_links.map((link: HeroNavigationLink, index: number) => {
                                            const isActive =
                                                activeHref.toLowerCase() === link.href.toLowerCase() ||
                                                (!activeHref && index === 0);
                                            const NavIcon = getMobileNavIcon(link.href, link.label);

                                            return (
                                                <li key={`mobile-${link.label}-${index}`}>
                                                    <SheetClose asChild>
                                                        <a
                                                            href={link.href}
                                                            aria-current={isActive ? 'page' : undefined}
                                                            onClick={(e) => handleNavClick(e, link.href, true)}
                                                            className={`flex min-h-[3.125rem] items-center gap-3.5 rounded-lg border px-4 py-3 font-[Poppins] text-[15px] font-semibold tracking-[0.1em] uppercase transition-colors ${
                                                                isActive
                                                                    ? 'border-[#A98B55]/65 bg-[#C6A66B]/10 text-[#C6A66B]'
                                                                    : 'border-transparent text-[#F5F1E8] hover:bg-[#191919] hover:text-[#DDC28D]'
                                                            }`}
                                                        >
                                                            <NavIcon
                                                                className={`size-[18px] shrink-0 stroke-[1.75] ${
                                                                    isActive ? 'text-[#C6A66B]' : 'text-[#F5F1E8]/80'
                                                                }`}
                                                                aria-hidden="true"
                                                            />
                                                            <span>{link.label}</span>
                                                        </a>
                                                    </SheetClose>
                                                </li>
                                            );
                                        })}
                                    </ul>
                                </nav>
                            </div>

                            {/* Anchored Bottom CTA with Subtle Divider */}
                            <div className="mt-8 border-t border-[#303030] pt-5">
                                <SheetClose asChild>
                                    <a
                                        href={hero.cta_destination}
                                        onClick={(e) => handleNavClick(e, hero.cta_destination, true)}
                                        className="mdl-cta-button flex min-h-[3rem] w-full items-center justify-center gap-2.5 rounded-md uppercase focus-visible:ring-2 focus-visible:ring-[#C6A66B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D0D0C] focus-visible:outline-hidden"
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
                                </SheetClose>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    );
}
