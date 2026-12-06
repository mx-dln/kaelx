import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { type HeroNavigationLink, type HeroSettingData } from '@/types';
import { Menu } from 'lucide-react';
import { type MouseEvent, useEffect, useState } from 'react';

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

        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('hashchange', onHashChange);
        };
    }, []);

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
                    ? 'border-b border-white/10 bg-[#050805]/90 backdrop-blur-md'
                    : 'bg-[#090d09]/30 backdrop-blur-[2px]'
            }`}
        >
            <div className="mdl-container flex min-h-[var(--mdl-nav-height)] items-center justify-between gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr]">
                {/* Left: MDL Brand Lockup */}
                <a
                    href="#home"
                    onClick={(e) => handleNavClick(e, '#home')}
                    aria-label={accessibleBrandLabel}
                    className="group inline-flex shrink-0 items-center justify-self-start rounded-xs focus-visible:ring-2 focus-visible:ring-[#c6ff00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#030503] focus-visible:outline-hidden"
                >
                    {hero.brand_logo ? (
                        isDefaultFigmaLogo ? (
                            <span className="relative block h-[2.125rem] w-[11.75rem] overflow-hidden sm:h-[2.5rem] sm:w-[13.75rem] xl:h-[2.625rem] xl:w-[14.4375rem]">
                                <img
                                    src={hero.brand_logo}
                                    alt=""
                                    aria-hidden="true"
                                    className="pointer-events-none absolute top-[-81.35%] left-[-23.81%] h-[262.7%] w-[143.29%] max-w-none select-none"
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
                                    <span className="hidden border-l border-[#c6ff00] pl-3 text-xs font-medium tracking-[0.18em] text-white/90 uppercase sm:inline-block">
                                        {hero.brand_descriptor}
                                    </span>
                                )}
                            </span>
                        )
                    ) : (
                        <span className="inline-flex items-center gap-3">
                            <span className="text-2xl font-extrabold tracking-tight text-white italic">
                                {hero.brand_name.slice(0, -1)}
                                <span className="text-[#c6ff00]">{hero.brand_name.slice(-1)}</span>
                            </span>
                            {hero.brand_descriptor && (
                                <span className="border-l border-[#c6ff00] pl-3 text-[0.6875rem] leading-tight font-medium tracking-[0.2em] text-white/90 uppercase">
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
                                        className="mdl-nav-link inline-block py-1 uppercase focus-visible:ring-2 focus-visible:ring-[#c6ff00] focus-visible:ring-offset-4 focus-visible:ring-offset-[#030503] focus-visible:outline-hidden"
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
                        className="mdl-cta-button hidden min-w-[11rem] items-center justify-center gap-2.5 uppercase focus-visible:ring-2 focus-visible:ring-[#c6ff00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#030503] focus-visible:outline-hidden lg:inline-flex"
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
                                className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-md border border-white/15 bg-white/5 text-white transition hover:border-[#c6ff00]/60 hover:text-[#c6ff00] focus-visible:ring-2 focus-visible:ring-[#c6ff00] focus-visible:outline-hidden lg:hidden"
                            >
                                <Menu className="size-5" aria-hidden="true" />
                            </button>
                        </SheetTrigger>
                        <SheetContent
                            side="right"
                            className="flex w-[min(85dvw,22rem)] flex-col justify-between border-l border-[#c6ff00]/20 bg-[#050805] p-6 text-white"
                        >
                            <div className="space-y-8">
                                <SheetHeader className="text-left">
                                    <SheetTitle className="font-[Poppins] text-base font-bold tracking-wider text-white uppercase">
                                        {hero.brand_name}
                                        {hero.brand_descriptor ? (
                                            <span className="ml-2 text-xs font-normal tracking-widest text-[#b8b8b8]">
                                                {hero.brand_descriptor}
                                            </span>
                                        ) : null}
                                    </SheetTitle>
                                    <SheetDescription className="sr-only">
                                        Portfolio primary navigation links
                                    </SheetDescription>
                                </SheetHeader>

                                <nav aria-label="Mobile Primary">
                                    <ul className="flex flex-col gap-2">
                                        {hero.navigation_links.map((link: HeroNavigationLink, index: number) => {
                                            const isActive =
                                                activeHref.toLowerCase() === link.href.toLowerCase() ||
                                                (!activeHref && index === 0);

                                            return (
                                                <li key={`mobile-${link.label}-${index}`}>
                                                    <SheetClose asChild>
                                                        <a
                                                            href={link.href}
                                                            aria-current={isActive ? 'page' : undefined}
                                                            onClick={(e) => handleNavClick(e, link.href, true)}
                                                            className={`flex items-center justify-between rounded-md px-3 py-3 font-[Poppins] text-base font-semibold tracking-wider uppercase transition ${
                                                                isActive
                                                                    ? 'border-l-2 border-[#c6ff00] bg-[#c6ff00]/10 text-[#c6ff00]'
                                                                    : 'text-white/90 hover:bg-white/5 hover:text-[#c6ff00]'
                                                            }`}
                                                        >
                                                            <span>{link.label}</span>
                                                        </a>
                                                    </SheetClose>
                                                </li>
                                            );
                                        })}
                                    </ul>
                                </nav>
                            </div>

                            <div className="border-t border-white/10 pt-5">
                                <SheetClose asChild>
                                    <a
                                        href={hero.cta_destination}
                                        onClick={(e) => handleNavClick(e, hero.cta_destination, true)}
                                        className="mdl-cta-button flex w-full items-center justify-center gap-2.5 uppercase"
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
