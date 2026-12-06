import GradientASCII from '@/components/GradientASCII/GradientASCII';
import { type HeroBackgroundConfig } from '@/types';

interface PortfolioHeroBackgroundProps {
    config?: HeroBackgroundConfig;
}

/**
 * MDL Brand Lime Palette:
 * - #86B900 (deep lime)
 * - #A8E600 (electric lime)
 * - #C6FF00 (primary neon lime)
 * - #E5FF75 (soft lime highlight)
 *
 * Ordered for the `horizon` field shader so the horizon rim & outer sky stay
 * deep/electric lime while the focal crest catches neon & soft lime highlights,
 * keeping the overall hero predominantly #030503 near-black.
 */
const MDL_ASCII_PALETTE = ['#86B900', '#A8E600', '#C6FF00', '#E5FF75', '#A8E600', '#86B900'];

export function PortfolioHeroBackground({ config }: PortfolioHeroBackgroundProps) {
    const glowScale = Math.max(0.2, Math.min(1.4, (config?.glow_intensity ?? 65) / 65));
    const vignetteAlpha = Math.max(0.18, Math.min(0.75, ((config?.overlay_opacity ?? 12) + 22) / 100));

    return (
        <div
            data-hero-background="gradient-ascii"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#030503] select-none"
            aria-hidden="true"
        >
            <GradientASCII
                colors={MDL_ASCII_PALETTE}
                shape="horizon"
                characters=" .:-=+*#%@"
                cellSize={16}
                density={0.75}
                glyphOpacity={0.72}
                gradientOpacity={0.34}
                glow={Number((0.32 * glowScale).toFixed(2))}
                depthOfField={0.15}
                flicker={0.12}
                softness={0.65}
                scale={1.2}
                flow={0.35}
                speed={0.35}
                grain={0.04}
                mouseInteraction={true}
                scrambleRadius={0.12}
                clickEffect="wave"
                intro={true}
                lightMode={false}
                className="absolute inset-0 h-full w-full"
            />

            {/* Subtle editorial contrast vignette keeping top nav, left copy, and bottom edge predominantly #030503 */}
            <div
                className="absolute inset-0"
                style={{
                    background: [
                        `radial-gradient(ellipse 85% 75% at 52% 38%, rgba(3,5,3,0.06) 0%, rgba(3,5,3,${vignetteAlpha.toFixed(2)}) 78%, rgba(3,5,3,0.88) 100%)`,
                        'linear-gradient(180deg, rgba(3,5,3,0.62) 0%, rgba(3,5,3,0.12) 26%, rgba(3,5,3,0.18) 68%, rgba(3,5,3,0.92) 100%)',
                    ].join(', '),
                }}
            />
        </div>
    );
}
