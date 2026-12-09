import gsap from 'gsap';
import { useEffect, useRef } from 'react';

interface EditorialRevealTextProps {
    text: string;
    className?: string;
    triggerKey?: string;
}

/**
 * Lightweight React Bits SplitText-inspired word reveal using GSAP.
 * Splits only by words to keep screen-reader semantics and line wrapping intact.
 */
export function EditorialRevealText({ text, className = '', triggerKey }: EditorialRevealTextProps) {
    const containerRef = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;

        const mm = gsap.matchMedia();

        mm.add('(prefers-reduced-motion: no-preference)', () => {
            const words = el.querySelectorAll<HTMLElement>('[data-split-word]');
            if (words.length === 0) return;

            const tween = gsap.fromTo(
                words,
                { yPercent: 105, opacity: 0 },
                {
                    yPercent: 0,
                    opacity: 1,
                    duration: 0.62,
                    stagger: 0.045,
                    ease: 'power3.out',
                    clearProps: 'transform,opacity',
                },
            );

            return () => {
                tween.kill();
            };
        });

        return () => mm.revert();
    }, [text, triggerKey]);

    const words = text.trim().split(/\s+/);

    return (
        <span ref={containerRef} className={`inline-flex flex-wrap gap-x-[0.22em] ${className}`}>
            {words.map((word, idx) => (
                <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom">
                    <span data-split-word className="inline-block">
                        {word}
                    </span>
                </span>
            ))}
        </span>
    );
}
