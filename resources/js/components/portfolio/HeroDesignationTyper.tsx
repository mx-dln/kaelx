import { useEffect, useMemo, useState } from 'react';

interface HeroDesignationTyperProps {
    designation: string;
}

export function HeroDesignationTyper({ designation }: HeroDesignationTyperProps) {
    const roles = useMemo(() => {
        const parts = designation
            .split(/\s*[•·]\s*/)
            .map((part) => part.trim())
            .filter(Boolean);
        return parts.length > 0 ? parts : ['Developer', 'Designer', 'System Builder'];
    }, [designation]);

    const [roleIndex, setRoleIndex] = useState(0);
    const [charCount, setCharCount] = useState(roles[0].length);
    const [phase, setPhase] = useState<'pause' | 'erasing' | 'typing'>('pause');
    const [isGlitching, setIsGlitching] = useState(false);
    const [reducedMotion, setReducedMotion] = useState(false);

    useEffect(() => {
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        const update = () => setReducedMotion(mq.matches);
        update();
        mq.addEventListener('change', update);
        return () => mq.removeEventListener('change', update);
    }, []);

    useEffect(() => {
        if (reducedMotion || roles.length === 0) return;

        const currentWord = roles[roleIndex % roles.length];
        let timeoutId: number;

        if (phase === 'pause') {
            timeoutId = window.setTimeout(() => {
                setIsGlitching(true);
                window.setTimeout(() => setIsGlitching(false), 180);
                setPhase('erasing');
            }, 1450);
        } else if (phase === 'erasing') {
            if (charCount > 0) {
                timeoutId = window.setTimeout(() => {
                    setCharCount((prev) => prev - 1);
                }, 42);
            } else {
                timeoutId = window.setTimeout(() => {
                    setRoleIndex((prev) => (prev + 1) % roles.length);
                    setIsGlitching(true);
                    window.setTimeout(() => setIsGlitching(false), 160);
                    setPhase('typing');
                }, 220);
            }
        } else {
            if (charCount < currentWord.length) {
                timeoutId = window.setTimeout(() => {
                    setCharCount((prev) => prev + 1);
                }, 76);
            } else {
                setPhase('pause');
            }
        }

        return () => window.clearTimeout(timeoutId);
    }, [charCount, phase, roleIndex, roles, reducedMotion]);

    const staticText = designation.replace(/·/g, '•');
    const activeWord = roles[roleIndex % roles.length] ?? '';
    const displayedText = activeWord.slice(0, charCount);

    if (reducedMotion) {
        return <p className="mdl-hero-designation mt-3 max-w-[15em] font-normal">{staticText}</p>;
    }

    return (
        <p className="mdl-hero-designation mt-3 min-h-[1.35em] max-w-[18em] font-normal">
            <span className="sr-only">{staticText}</span>
            <span aria-hidden="true" className={`inline-flex items-center ${isGlitching ? 'mdl-typer-glitch' : ''}`}>
                <span>{displayedText}</span>
                <span className="mdl-typer-cursor" />
            </span>
        </p>
    );
}
