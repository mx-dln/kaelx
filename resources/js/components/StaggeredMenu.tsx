'use client';

import gsap from 'gsap';
import { type ReactNode, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import './StaggeredMenu.css';

export interface StaggeredMenuProps {
    open: boolean;
    onClose: () => void;
    colors?: string[];
    header: ReactNode;
    children: ReactNode;
    footer?: ReactNode;
    triggerRef?: React.RefObject<HTMLButtonElement | null>;
}

export function StaggeredMenu({
    open,
    onClose,
    colors = ['#14120E', '#1F1A12'],
    header,
    children,
    footer,
    triggerRef,
}: StaggeredMenuProps) {
    const [isAnimating, setIsAnimating] = useState(false);
    const rootRef = useRef<HTMLDivElement>(null);
    const backdropRef = useRef<HTMLDivElement>(null);
    const preLayersRef = useRef<HTMLDivElement>(null);
    const panelRef = useRef<HTMLElement>(null);
    const closeBtnFocusReturnRef = useRef(false);
    const openTlRef = useRef<gsap.core.Timeline | null>(null);
    const closeTlRef = useRef<gsap.core.Timeline | null>(null);

    const isActive = open || isAnimating;

    // Initial offscreen state before first paint
    useLayoutEffect(() => {
        const panel = panelRef.current;
        const backdrop = backdropRef.current;
        const preLayers = preLayersRef.current
            ? (Array.from(preLayersRef.current.querySelectorAll('.mdl-sm-prelayer')) as HTMLElement[])
            : [];

        if (!panel || !backdrop) return;

        gsap.set([panel, ...preLayers], { xPercent: 100 });
        gsap.set(backdrop, { opacity: 0 });
    }, []);

    // Body scroll lock without breaking GSAP / ScrollTrigger scroll positions
    useEffect(() => {
        if (!open) return;

        const html = document.documentElement;
        const body = document.body;
        const prevHtmlOverflow = html.style.overflow;
        const prevBodyOverflow = body.style.overflow;

        html.style.overflow = 'hidden';
        body.style.overflow = 'hidden';

        return () => {
            html.style.overflow = prevHtmlOverflow;
            body.style.overflow = prevBodyOverflow;
        };
    }, [open]);

    // Close on Escape and return focus to trigger button
    useEffect(() => {
        if (!open) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                event.preventDefault();
                closeBtnFocusReturnRef.current = true;
                onClose();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [open, onClose]);

    // Staggered open / reverse close animation
    useLayoutEffect(() => {
        const panel = panelRef.current;
        const backdrop = backdropRef.current;
        const preLayers = preLayersRef.current
            ? (Array.from(preLayersRef.current.querySelectorAll('.mdl-sm-prelayer')) as HTMLElement[])
            : [];

        if (!panel || !backdrop) return;

        const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
        const itemLabels = Array.from(panel.querySelectorAll('.mdl-sm-item-label')) as HTMLElement[];
        const ctaWrap = panel.querySelector('.mdl-sm-cta-wrap') as HTMLElement | null;

        openTlRef.current?.kill();
        closeTlRef.current?.kill();

        if (open) {
            setIsAnimating(true);

            if (prefersReduced) {
                gsap.set(backdrop, { opacity: 1 });
                gsap.set([panel, ...preLayers], { xPercent: 0 });
                if (itemLabels.length) gsap.set(itemLabels, { yPercent: 0, rotate: 0, opacity: 1 });
                if (ctaWrap) gsap.set(ctaWrap, { y: 0, opacity: 1 });
                setIsAnimating(false);
                return;
            }

            if (itemLabels.length) {
                gsap.set(itemLabels, { yPercent: 125, rotate: 4, opacity: 0 });
            }
            if (ctaWrap) {
                gsap.set(ctaWrap, { y: 18, opacity: 0 });
            }

            const tl = gsap.timeline({
                onComplete: () => {
                    setIsAnimating(false);
                },
            });

            tl.to(backdrop, { opacity: 1, duration: 0.35, ease: 'power2.out' }, 0);

            preLayers.forEach((layer, idx) => {
                tl.fromTo(
                    layer,
                    { xPercent: 100 },
                    { xPercent: 0, duration: 0.42, ease: 'power4.out' },
                    idx * 0.06,
                );
            });

            const panelStart = preLayers.length ? (preLayers.length - 1) * 0.06 + 0.07 : 0;
            tl.fromTo(
                panel,
                { xPercent: 100 },
                { xPercent: 0, duration: 0.52, ease: 'power4.out' },
                panelStart,
            );

            if (itemLabels.length) {
                tl.to(
                    itemLabels,
                    {
                        yPercent: 0,
                        rotate: 0,
                        opacity: 1,
                        duration: 0.62,
                        ease: 'power4.out',
                        stagger: { each: 0.065, from: 'start' },
                    },
                    panelStart + 0.12,
                );
            }

            if (ctaWrap) {
                tl.to(
                    ctaWrap,
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.45,
                        ease: 'power3.out',
                    },
                    panelStart + 0.16 + itemLabels.length * 0.055,
                );
            }

            openTlRef.current = tl;
        } else {
            setIsAnimating(true);

            if (prefersReduced) {
                gsap.set(backdrop, { opacity: 0 });
                gsap.set([panel, ...preLayers], { xPercent: 100 });
                setIsAnimating(false);
                if (closeBtnFocusReturnRef.current) {
                    closeBtnFocusReturnRef.current = false;
                    triggerRef?.current?.focus();
                }
                return;
            }

            const tl = gsap.timeline({
                onComplete: () => {
                    if (itemLabels.length) {
                        gsap.set(itemLabels, { yPercent: 125, rotate: 4, opacity: 0 });
                    }
                    if (ctaWrap) {
                        gsap.set(ctaWrap, { y: 18, opacity: 0 });
                    }
                    setIsAnimating(false);
                    if (closeBtnFocusReturnRef.current) {
                        closeBtnFocusReturnRef.current = false;
                        triggerRef?.current?.focus();
                    }
                },
            });

            if (ctaWrap) {
                tl.to(ctaWrap, { y: 12, opacity: 0, duration: 0.16, ease: 'power2.in' }, 0);
            }
            if (itemLabels.length) {
                tl.to(
                    itemLabels,
                    {
                        yPercent: 90,
                        opacity: 0,
                        duration: 0.18,
                        stagger: { each: 0.025, from: 'end' },
                        ease: 'power2.in',
                    },
                    0,
                );
            }

            tl.to(panel, { xPercent: 100, duration: 0.32, ease: 'power3.in' }, 0.08);
            preLayers
                .slice()
                .reverse()
                .forEach((layer, idx) => {
                    tl.to(layer, { xPercent: 100, duration: 0.28, ease: 'power3.in' }, 0.12 + idx * 0.04);
                });
            tl.to(backdrop, { opacity: 0, duration: 0.28, ease: 'power2.in' }, 0.1);

            closeTlRef.current = tl;
        }
    }, [open, triggerRef]);

    const handleBackdropClick = useCallback(() => {
        closeBtnFocusReturnRef.current = true;
        onClose();
    }, [onClose]);

    const preLayers = colors.slice(0, 3);

    const content = (
        <div
            ref={rootRef}
            className="mdl-sm-root lg:hidden"
            data-open={open || undefined}
            data-active={isActive || undefined}
            aria-hidden={!open}
            inert={!open ? true : undefined}
        >
            <div ref={backdropRef} className="mdl-sm-backdrop" onClick={handleBackdropClick} />

            <div ref={preLayersRef} className="mdl-sm-prelayers" aria-hidden="true">
                {preLayers.map((color, idx) => (
                    <div key={idx} className="mdl-sm-prelayer" style={{ backgroundColor: color }} />
                ))}
            </div>

            <aside
                id="mdl-mobile-staggered-menu"
                ref={panelRef}
                role="dialog"
                aria-modal={open ? 'true' : undefined}
                aria-label="Mobile navigation"
                className="mdl-sm-panel text-[#F5F1E8]"
            >
                <div>
                    {header}
                    {children}
                </div>

                {footer && <div className="mdl-sm-cta-wrap mt-8 border-t border-[#303030] pt-5">{footer}</div>}
            </aside>
        </div>
    );

    if (typeof document === 'undefined') {
        return null;
    }

    return createPortal(content, document.body);
}

export default StaggeredMenu;
