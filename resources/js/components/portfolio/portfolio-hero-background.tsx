import GradientASCII from '@/components/GradientASCII/GradientASCII';
import { type HeroBackgroundConfig } from '@/types';

interface PortfolioHeroBackgroundProps {
    config?: HeroBackgroundConfig;
}

const MDL_GOLD_PALETTE = ['#7A6238', '#A98B55', '#C6A66B', '#DDC28D'];

/**
 * Full-bleed React Bits Gradient ASCII backdrop tuned to MDL's Deep Black + Champagne Gold palette.
 */
export function PortfolioHeroBackground({ config }: PortfolioHeroBackgroundProps) {
    const showGlow = config?.show_glow ?? true;

    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[#111111] select-none"
        >
            <GradientASCII
                colors={MDL_GOLD_PALETTE}
                shape="horizon"
                characters=" .:-=+*#%@"
                cellSize={16}
                density={0.75}
                glyphOpacity={0.48}
                gradientOpacity={0.34}
                glow={showGlow ? 0.18 : 0}
                depthOfField={0.15}
                flicker={0.1}
                softness={0.68}
                scale={1.2}
                flow={0.32}
                speed={0.32}
                grain={0.04}
                mouseInteraction={true}
                scrambleRadius={0.12}
                clickEffect="wave"
                intro={true}
                lightMode={false}
                className="h-full w-full"
            />

            {/* Subtle dark scrim behind left hero typography so MICHAEL pops cleanly */}
            <div
                className="pointer-events-none absolute inset-0"
                style={{
                    background:
                        'radial-gradient(ellipse 52% 62% at 24% 46%, rgba(17, 17, 17, 0.62) 0%, rgba(17, 17, 17, 0.25) 55%, transparent 82%)',
                }}
            />

            {/* Bottom edge blend into #080907 so the transition into the marquee and Work stays seamless */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080907] via-[#080907]/65 to-transparent" />
        </div>
    );
}
