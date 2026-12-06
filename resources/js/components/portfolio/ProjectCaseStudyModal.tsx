import { TECH_LOGO_MAP } from '@/data/projects';
import { type PortfolioProject } from '@/types';
import { ArrowUpRight, CheckCircle2, Globe, X } from 'lucide-react';
import { useEffect, useId, useRef } from 'react';

interface ProjectCaseStudyModalProps {
    project: PortfolioProject | null;
    projectIndex: number;
    onClose: () => void;
}

function formatHost(url: string): string {
    try {
        const parsed = new URL(url);
        return `${parsed.host}${parsed.pathname === '/' ? '' : parsed.pathname}`;
    } catch {
        return url;
    }
}

export function ProjectCaseStudyModal({ project, projectIndex, onClose }: ProjectCaseStudyModalProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const titleId = useId();

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (project) {
            if (!dialog.open) {
                dialog.showModal();
            }
        } else if (dialog.open) {
            dialog.close();
        }
    }, [project]);

    // Light-dismiss fallback for browsers without native `closedby="any"` (e.g., Safari)
    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        const handleClose = () => {
            dialog.returnValue = '';
            onClose();
        };

        dialog.addEventListener('close', handleClose);

        if ('closedBy' in HTMLDialogElement.prototype) {
            return () => dialog.removeEventListener('close', handleClose);
        }

        const isOutside = (e: PointerEvent) => {
            const r = dialog.getBoundingClientRect();
            return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
        };

        let pressedOutside = false;
        const onPointerDown = (e: PointerEvent) => {
            pressedOutside = isOutside(e);
        };
        const onPointerUp = (e: PointerEvent) => {
            if (pressedOutside && isOutside(e) && dialog.open) {
                dialog.close();
            }
        };

        dialog.addEventListener('pointerdown', onPointerDown);
        dialog.addEventListener('pointerup', onPointerUp);

        return () => {
            dialog.removeEventListener('close', handleClose);
            dialog.removeEventListener('pointerdown', onPointerDown);
            dialog.removeEventListener('pointerup', onPointerUp);
        };
    }, [onClose]);

    const caseStudy = project?.caseStudy;
    const indexLabel = String(projectIndex + 1).padStart(2, '0');

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby={titleId}
            {...({ closedby: 'any' } as Record<string, string>)}
            className="mdl-case-dialog"
        >
            {project && caseStudy ? (
                <>
                    {/* Modal Header */}
                    <div className="flex items-start justify-between gap-4 border-b border-white/10 bg-[#0a0d0a] px-6 py-5 sm:px-8">
                        <div className="space-y-1.5">
                            <p className="font-[Poppins] text-xs font-medium tracking-[0.18em] text-[#C6FF00] uppercase">
                                {indexLabel} · {project.projectType} · {project.categoryLabel} · {project.year}
                            </p>
                            <h1 id={titleId} className="font-display text-3xl tracking-wide text-white uppercase sm:text-4xl">
                                {project.title}
                            </h1>
                        </div>

                        <form method="dialog">
                            <button
                                type="submit"
                                value="close"
                                autoFocus
                                aria-label={`Close ${project.title} case study`}
                                className="inline-flex size-10 shrink-0 cursor-pointer items-center justify-center border border-white/15 bg-white/5 text-white transition hover:border-[#C6FF00] hover:text-[#C6FF00] focus-visible:ring-2 focus-visible:ring-[#C6FF00] focus-visible:outline-hidden"
                            >
                                <X className="size-5" aria-hidden="true" />
                            </button>
                        </form>
                    </div>

                    {/* Scrollable Case Study Body */}
                    <div className="flex-1 space-y-8 overflow-y-auto px-6 py-6 sm:px-8 sm:py-8">
                        {project.thumbnail ? (
                            <div className="overflow-hidden border border-white/10 bg-[#050705]">
                                <img
                                    src={project.thumbnail}
                                    alt={`${project.title} preview`}
                                    className="aspect-[16/9] w-full object-cover"
                                />
                            </div>
                        ) : project.projectUrl ? (
                            <div className="flex items-center justify-between border border-white/10 bg-[#0d100d] px-4 py-3 text-xs text-[#A0A0A0]">
                                <span className="inline-flex items-center gap-2 text-white">
                                    <Globe className="size-4 text-[#C6FF00]" aria-hidden="true" />
                                    {formatHost(project.projectUrl)}
                                </span>
                                <span className="tracking-widest uppercase">Live Website</span>
                            </div>
                        ) : null}

                        <div className="grid gap-6 md:grid-cols-2">
                            <section className="space-y-2 border border-white/10 bg-[#0c0f0c] p-5">
                                <h2 className="font-[Poppins] text-xs font-semibold tracking-[0.18em] text-[#C6FF00] uppercase">
                                    Project Overview
                                </h2>
                                <p className="font-[Poppins] text-sm leading-relaxed text-[#D4D8D4]">
                                    {caseStudy.overview}
                                </p>
                            </section>

                            <section className="space-y-2 border border-white/10 bg-[#0c0f0c] p-5">
                                <h2 className="font-[Poppins] text-xs font-semibold tracking-[0.18em] text-[#C6FF00] uppercase">
                                    Project Objective
                                </h2>
                                <p className="font-[Poppins] text-sm leading-relaxed text-[#D4D8D4]">
                                    {caseStudy.objective}
                                </p>
                            </section>
                        </div>

                        <div className="grid gap-6 md:grid-cols-2">
                            <section className="space-y-2">
                                <h2 className="font-[Poppins] text-xs font-semibold tracking-[0.18em] text-[#C6FF00] uppercase">
                                    Problem Being Solved
                                </h2>
                                <p className="font-[Poppins] text-sm leading-relaxed text-[#A0A0A0]">
                                    {caseStudy.problem}
                                </p>
                            </section>

                            <section className="space-y-2.5">
                                <h2 className="font-[Poppins] text-xs font-semibold tracking-[0.18em] text-[#C6FF00] uppercase">
                                    Role &amp; Responsibilities
                                </h2>
                                <ul className="space-y-1.5">
                                    {caseStudy.role.map((item) => (
                                        <li key={item} className="flex items-start gap-2 font-[Poppins] text-sm text-[#D4D8D4]">
                                            <span className="mt-2 size-1.5 shrink-0 bg-[#C6FF00]" aria-hidden="true" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        </div>

                        <div className="grid gap-6 md:grid-cols-2">
                            <section className="space-y-2 border-l-2 border-[#C6FF00]/50 pl-4">
                                <h2 className="font-[Poppins] text-xs font-semibold tracking-[0.18em] text-[#C6FF00] uppercase">
                                    Design Approach
                                </h2>
                                <p className="font-[Poppins] text-sm leading-relaxed text-[#A0A0A0]">
                                    {caseStudy.designApproach}
                                </p>
                            </section>

                            <section className="space-y-2 border-l-2 border-white/20 pl-4">
                                <h2 className="font-[Poppins] text-xs font-semibold tracking-[0.18em] text-[#C6FF00] uppercase">
                                    Development Approach
                                </h2>
                                <p className="font-[Poppins] text-sm leading-relaxed text-[#A0A0A0]">
                                    {caseStudy.developmentApproach}
                                </p>
                            </section>
                        </div>

                        <section className="space-y-3">
                            <h2 className="font-[Poppins] text-xs font-semibold tracking-[0.18em] text-[#C6FF00] uppercase">
                                Technologies Used
                            </h2>
                            <ul className="flex flex-wrap gap-2">
                                {project.technologies.map((tech) => {
                                    const logoSrc = TECH_LOGO_MAP[tech];
                                    return (
                                        <li
                                            key={`modal-tech-${tech}`}
                                            className="inline-flex items-center gap-2 border border-white/12 bg-[#0f120f] px-3 py-1.5 font-[Poppins] text-xs font-medium text-white"
                                        >
                                            {logoSrc ? (
                                                <img
                                                    src={logoSrc}
                                                    alt=""
                                                    aria-hidden="true"
                                                    width={16}
                                                    height={16}
                                                    className="size-4 object-contain"
                                                />
                                            ) : null}
                                            <span>{tech}</span>
                                        </li>
                                    );
                                })}
                            </ul>
                        </section>

                        {(caseStudy.features ?? project.features)?.length ? (
                            <section className="space-y-3">
                                <h2 className="font-[Poppins] text-xs font-semibold tracking-[0.18em] text-[#C6FF00] uppercase">
                                    Features Implemented
                                </h2>
                                <ul className="grid gap-2.5 sm:grid-cols-2">
                                    {(caseStudy.features ?? project.features ?? []).map((feature) => (
                                        <li
                                            key={feature}
                                            className="flex items-start gap-2.5 border border-white/8 bg-[#0c0f0c] px-3.5 py-2.5 font-[Poppins] text-sm text-[#DCE0DC]"
                                        >
                                            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#C6FF00]" aria-hidden="true" />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        ) : null}

                        {project.gallery.length > 0 ? (
                            <section className="space-y-3">
                                <h2 className="font-[Poppins] text-xs font-semibold tracking-[0.18em] text-[#C6FF00] uppercase">
                                    Screenshots
                                </h2>
                                <div className="grid gap-4 sm:grid-cols-2">
                                    {project.gallery.map((shot) => (
                                        <figure key={shot.src} className="overflow-hidden border border-white/10 bg-[#050705]">
                                            <img
                                                src={shot.src ?? undefined}
                                                alt={shot.alt}
                                                loading="lazy"
                                                decoding="async"
                                                className="aspect-[16/10] w-full object-cover"
                                            />
                                            {shot.caption ? (
                                                <figcaption className="px-3 py-2 font-[Poppins] text-xs text-[#A0A0A0]">
                                                    {shot.caption}
                                                </figcaption>
                                            ) : null}
                                        </figure>
                                    ))}
                                </div>
                            </section>
                        ) : null}

                        {caseStudy.results && caseStudy.results.length > 0 ? (
                            <section className="space-y-3">
                                <h2 className="font-[Poppins] text-xs font-semibold tracking-[0.18em] text-[#C6FF00] uppercase">
                                    Verified Results
                                </h2>
                                <ul className="space-y-2">
                                    {caseStudy.results.map((result) => (
                                        <li key={result} className="font-[Poppins] text-sm text-[#D4D8D4]">
                                            {result}
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        ) : null}
                    </div>

                    {/* Modal Footer */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#0a0d0a] px-6 py-4 sm:px-8">
                        <form method="dialog">
                            <button
                                type="submit"
                                value="close"
                                className="inline-flex min-h-10 cursor-pointer items-center border border-white/15 px-4 py-2 font-[Poppins] text-xs font-semibold tracking-[0.1em] text-white/90 uppercase transition hover:border-[#C6FF00] hover:text-[#C6FF00]"
                            >
                                Back to Selected Work
                            </button>
                        </form>

                        {project.projectUrl ? (
                            <a
                                href={project.projectUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-10 items-center gap-2 bg-[#C6FF00] px-5 py-2 font-[Poppins] text-xs font-semibold tracking-[0.1em] text-[#080B05] uppercase transition hover:bg-[#D8FF3E]"
                            >
                                <span>Visit Live Project</span>
                                <ArrowUpRight className="size-4" aria-hidden="true" />
                            </a>
                        ) : null}
                    </div>
                </>
            ) : null}
        </dialog>
    );
}
