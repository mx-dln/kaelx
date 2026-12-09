import { EditorialRevealText } from '@/components/portfolio/EditorialRevealText';
import { TECH_LOGO_MAP } from '@/data/projects';
import { type PortfolioProject } from '@/types';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';

interface ProjectCaseStudyModalProps {
    project: PortfolioProject | null;
    projectIndex: number;
    projects: PortfolioProject[];
    onSelectProject: (project: PortfolioProject, index: number) => void;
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

export function ProjectCaseStudyModal({
    project,
    projectIndex,
    projects,
    onSelectProject,
    onClose,
}: ProjectCaseStudyModalProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const caseStudyDetailsRef = useRef<HTMLElement>(null);
    const titleId = useId();
    const [activeImageIndex, setActiveImageIndex] = useState(0);

    // Sync dialog open/close and lock background scrolling cleanly without losing scroll position
    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (!project) {
            if (dialog.open) {
                dialog.close();
            }
            return;
        }

        const prevHtmlOverflow = document.documentElement.style.overflow;
        const prevBodyOverflow = document.body.style.overflow;
        document.documentElement.style.overflow = 'hidden';
        document.body.style.overflow = 'hidden';

        if (!dialog.open) {
            dialog.showModal();
        }
        dialog.scrollTop = 0;
        setActiveImageIndex(0);

        return () => {
            document.documentElement.style.overflow = prevHtmlOverflow;
            document.body.style.overflow = prevBodyOverflow;
        };
    }, [project]);

    // Native close / light-dismiss synchronization
    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        const handleClose = () => {
            dialog.returnValue = '';
            onClose();
        };

        dialog.addEventListener('close', handleClose);
        return () => dialog.removeEventListener('close', handleClose);
    }, [onClose]);

    const caseStudy = project?.caseStudy;
    const indexLabel = String(projectIndex + 1).padStart(2, '0');
    const primaryImage = project?.featuredImage ?? project?.thumbnail ?? null;

    const previewItems: { src: string; caption: string }[] = project
        ? [
              ...(primaryImage
                  ? [
                        {
                            src: primaryImage,
                            caption: project.imageAlt || `${project.title} preview`,
                        },
                    ]
                  : []),
              ...(project.gallery ?? [])
                  .filter((item): item is { src: string; alt: string; caption?: string } => Boolean(item.src && item.src !== primaryImage))
                  .map((item) => ({
                      src: item.src,
                      caption: item.caption || item.alt || `${project.title} preview`,
                  })),
          ]
        : [];

    const activePreview = previewItems[activeImageIndex] ?? previewItems[0] ?? null;
    const featureList = caseStudy?.features ?? project?.features ?? [];

    const prevIndex = projects.length > 0 ? (projectIndex - 1 + projects.length) % projects.length : 0;
    const nextIndex = projects.length > 0 ? (projectIndex + 1) % projects.length : 0;
    const prevProject = projects[prevIndex] ?? null;
    const nextProject = projects[nextIndex] ?? null;

    const handleScrollToCaseStudy = () => {
        caseStudyDetailsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby={titleId}
            {...({ closedby: 'any' } as Record<string, string>)}
            className="mdl-case-dialog"
        >
            {project ? (
                <div className="flex min-h-full flex-col bg-[#0B0B0A]">
                    {/* Top Utility Header */}
                    <header className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-[#303030] bg-[#0B0B0A]/95 px-6 py-4 backdrop-blur-xs sm:px-10 lg:px-14">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-[Poppins] text-[11px] font-medium tracking-[0.18em] uppercase">
                            <span className="font-semibold text-[#C6A66B]">{indexLabel}</span>
                            <span aria-hidden="true" className="text-[#303030]">
                                /
                            </span>
                            <span className="text-[#F5F1E8]/85">{project.categoryLabel}</span>
                            <span aria-hidden="true" className="hidden text-[#303030] sm:inline">
                                ·
                            </span>
                            <span className="hidden text-[#A1A1A1] sm:inline">{project.year}</span>
                            {project.status ? (
                                <span className="rounded border border-[#A98B55]/50 bg-[#C6A66B]/10 px-2 py-0.5 text-[10px] font-semibold tracking-[0.12em] text-[#DDC28D]">
                                    {project.status}
                                </span>
                            ) : null}
                        </div>

                        <form method="dialog">
                            <button
                                type="submit"
                                value="close"
                                autoFocus
                                aria-label={`Close ${project.title} project detail`}
                                className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#303030] px-3.5 py-1.5 font-[Poppins] text-[11px] font-medium tracking-[0.14em] text-[#F5F1E8]/85 uppercase transition-colors hover:border-[#C6A66B] hover:text-[#C6A66B] focus-visible:ring-2 focus-visible:ring-[#C6A66B] focus-visible:outline-hidden"
                            >
                                <span>Close</span>
                                <X className="size-3.5" aria-hidden="true" />
                            </button>
                        </form>
                    </header>

                    {/* Primary Full-Viewport 2-Column Presentation (40% Left Info / 60% Right Large Preview) */}
                    <main className="mx-auto flex w-full max-w-[82rem] flex-1 flex-col justify-center px-6 py-8 sm:px-10 sm:py-10 lg:px-14 lg:py-12">
                        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-8 lg:gap-12">
                            {/* LEFT COLUMN (40% on tablet/desktop): Editorial Project Information */}
                            <div className="order-1 flex flex-col md:col-span-5">
                                {/* 1. Number, Category, Year & Status */}
                                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-[Poppins] text-[11px] font-medium tracking-[0.16em] uppercase">
                                    <span className="text-[#C6A66B]">{indexLabel}</span>
                                    <span className="text-[#A1A1A1]">
                                        {project.categoryLabel} · {project.year}
                                    </span>
                                    {project.status ? (
                                        <span className="rounded border border-[#A98B55]/50 bg-[#C6A66B]/10 px-2 py-0.5 text-[10px] font-semibold tracking-[0.12em] text-[#DDC28D]">
                                            {project.status}
                                        </span>
                                    ) : null}
                                </div>

                                {/* 2. Large Project Title */}
                                <h1 id={titleId} className="mdl-case-title mt-3 text-[#F5F1E8] uppercase">
                                    <EditorialRevealText text={project.title} triggerKey={project.slug} />
                                </h1>

                                {/* 3. Short Project Description */}
                                <p className="mt-4 font-[Poppins] text-sm leading-[1.75] text-[#A1A1A1] sm:text-[15px]">
                                    {project.description}
                                </p>

                                {/* 4. Project Type & Technology Stack */}
                                <div className="mt-6 space-y-4 border-t border-[#303030] pt-5">
                                    <div className="flex items-center justify-between font-[Poppins] text-xs">
                                        <span className="tracking-[0.14em] text-[#A1A1A1] uppercase">Project Type</span>
                                        <span className="font-medium text-[#F5F1E8]">{project.projectType}</span>
                                    </div>

                                    {project.technologies.length > 0 ? (
                                        <div>
                                            <p className="mb-2.5 font-[Poppins] text-[11px] font-medium tracking-[0.14em] text-[#A1A1A1] uppercase">
                                                Technology Stack
                                            </p>
                                            <ul aria-label="Technologies used" className="flex flex-wrap gap-2">
                                                {project.technologies.map((tech) => {
                                                    const logoSrc = TECH_LOGO_MAP[tech];
                                                    return (
                                                        <li
                                                            key={`detail-tech-${tech}`}
                                                            className="inline-flex items-center gap-1.5 rounded-md border border-[#303030] bg-[#161614] px-2.5 py-1 font-[Poppins] text-[11px] font-medium text-[#F5F1E8]/90"
                                                        >
                                                            {logoSrc ? (
                                                                <img
                                                                    src={logoSrc}
                                                                    alt=""
                                                                    aria-hidden="true"
                                                                    width={13}
                                                                    height={13}
                                                                    className="size-3.5 object-contain"
                                                                />
                                                            ) : null}
                                                            <span>{tech}</span>
                                                        </li>
                                                    );
                                                })}
                                            </ul>
                                        </div>
                                    ) : null}
                                </div>

                                {/* 5. Project Action Links */}
                                <div className="mt-7 flex flex-wrap items-center gap-3">
                                    {project.projectUrl ? (
                                        <a
                                            href={project.projectUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 rounded-md bg-[#C6A66B] px-4 py-2.5 font-[Poppins] text-[11px] font-semibold tracking-[0.12em] text-[#111111] uppercase transition-colors hover:bg-[#DDC28D] focus-visible:ring-2 focus-visible:ring-[#C6A66B] focus-visible:outline-hidden"
                                        >
                                            <span>Visit Live Site ({formatHost(project.projectUrl)})</span>
                                            <ArrowUpRight className="size-3.5" aria-hidden="true" />
                                        </a>
                                    ) : null}

                                    {caseStudy ? (
                                        <button
                                            type="button"
                                            onClick={handleScrollToCaseStudy}
                                            className={`inline-flex cursor-pointer items-center gap-2 rounded-md px-4 py-2.5 font-[Poppins] text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors focus-visible:ring-2 focus-visible:ring-[#C6A66B] focus-visible:outline-hidden ${
                                                project.projectUrl
                                                    ? 'border border-[#A98B55]/60 text-[#F5F1E8] hover:border-[#DDC28D] hover:text-[#DDC28D]'
                                                    : 'bg-[#C6A66B] text-[#111111] hover:bg-[#DDC28D]'
                                            }`}
                                        >
                                            <span>View Case Study</span>
                                            <ArrowUpRight className="size-3.5" aria-hidden="true" />
                                        </button>
                                    ) : null}
                                </div>

                                {/* 6. Previous / Next Project Navigation */}
                                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#303030] pt-5">
                                    {prevProject ? (
                                        <button
                                            type="button"
                                            onClick={() => onSelectProject(prevProject, prevIndex)}
                                            className="group inline-flex cursor-pointer items-center gap-2 font-[Poppins] text-[11px] font-medium tracking-[0.12em] text-[#A1A1A1] uppercase transition-colors hover:text-[#C6A66B] focus-visible:ring-2 focus-visible:ring-[#C6A66B] focus-visible:outline-hidden"
                                        >
                                            <ArrowLeft
                                                className="size-3.5 transition-transform group-hover:-translate-x-1"
                                                aria-hidden="true"
                                            />
                                            <span>
                                                Prev · {String(prevIndex + 1).padStart(2, '0')}
                                            </span>
                                        </button>
                                    ) : null}

                                    {nextProject ? (
                                        <button
                                            type="button"
                                            onClick={() => onSelectProject(nextProject, nextIndex)}
                                            className="group inline-flex cursor-pointer items-center gap-2 font-[Poppins] text-[11px] font-medium tracking-[0.12em] text-[#A1A1A1] uppercase transition-colors hover:text-[#C6A66B] focus-visible:ring-2 focus-visible:ring-[#C6A66B] focus-visible:outline-hidden"
                                        >
                                            <span>
                                                Next · {String(nextIndex + 1).padStart(2, '0')}
                                            </span>
                                            <ArrowRight
                                                className="size-3.5 transition-transform group-hover:translate-x-1"
                                                aria-hidden="true"
                                            />
                                        </button>
                                    ) : null}
                                </div>
                            </div>

                            {/* RIGHT COLUMN (60% on tablet/desktop): Large Project Preview */}
                            <div className="order-2 md:col-span-7">
                                {activePreview ? (
                                    <figure>
                                        <div className="flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-xl border border-[#303030] bg-[#161614] p-3 sm:p-4">
                                            <img
                                                src={activePreview.src}
                                                alt={activePreview.caption}
                                                className={`max-h-full max-w-full object-contain ${
                                                    project.isLogoVisual && activeImageIndex === 0 ? 'p-8 sm:p-12' : ''
                                                }`}
                                            />
                                        </div>

                                        <figcaption className="mt-3 flex items-center justify-between font-[Poppins] text-[11px] tracking-[0.14em] text-[#A1A1A1] uppercase">
                                            <span className="truncate">{activePreview.caption}</span>
                                            <span className="shrink-0 text-[#C6A66B]">{indexLabel}</span>
                                        </figcaption>

                                        {/* Thumbnail Navigation when multiple images exist */}
                                        {previewItems.length > 1 ? (
                                            <div
                                                role="group"
                                                aria-label="Project preview thumbnails"
                                                className="mt-4 flex flex-wrap gap-2.5"
                                            >
                                                {previewItems.map((item, idx) => {
                                                    const isSelected = idx === activeImageIndex;
                                                    return (
                                                        <button
                                                            key={`${item.src}-${idx}`}
                                                            type="button"
                                                            onClick={() => setActiveImageIndex(idx)}
                                                            aria-label={`View screenshot ${idx + 1}`}
                                                            aria-pressed={isSelected}
                                                            className={`h-14 w-24 cursor-pointer overflow-hidden rounded-md border bg-[#161614] p-1 transition-colors ${
                                                                isSelected
                                                                    ? 'border-[#C6A66B]'
                                                                    : 'border-[#303030] opacity-70 hover:border-[#A98B55] hover:opacity-100'
                                                            }`}
                                                        >
                                                            <img
                                                                src={item.src}
                                                                alt=""
                                                                className="h-full w-full object-contain"
                                                            />
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        ) : null}
                                    </figure>
                                ) : null}
                            </div>
                        </div>

                        {/* Case Study Breakdown (naturally below the fold in the same single scroll flow) */}
                        {caseStudy ? (
                            <section
                                ref={caseStudyDetailsRef}
                                aria-label="Case study details"
                                className="mt-16 border-t border-[#303030] pt-12"
                            >
                                <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
                                    <div className="space-y-3 lg:col-span-5">
                                        <h2 className="font-[Poppins] text-[11px] font-semibold tracking-[0.2em] text-[#C6A66B] uppercase">
                                            Overview &amp; Challenge
                                        </h2>
                                        <p className="font-[Poppins] text-sm leading-[1.8] text-[#F5F1E8]">
                                            {caseStudy.overview}
                                        </p>
                                        <p className="font-[Poppins] text-sm leading-[1.8] text-[#A1A1A1]">
                                            {caseStudy.problem}
                                        </p>
                                    </div>

                                    <div className="space-y-3 lg:col-span-7 lg:border-l lg:border-[#303030] lg:pl-10">
                                        <h2 className="font-[Poppins] text-[11px] font-semibold tracking-[0.2em] text-[#C6A66B] uppercase">
                                            Approach &amp; Execution
                                        </h2>
                                        <p className="font-[Poppins] text-sm leading-[1.8] text-[#F5F1E8]">
                                            {caseStudy.developmentApproach}
                                        </p>
                                        <p className="font-[Poppins] text-sm leading-[1.8] text-[#A1A1A1]">
                                            {caseStudy.designApproach}
                                        </p>
                                    </div>
                                </div>

                                {(featureList.length > 0 || (caseStudy.results && caseStudy.results.length > 0)) ? (
                                    <div className="mt-10 grid gap-10 border-t border-[#303030] pt-10 md:grid-cols-2">
                                        {featureList.length > 0 ? (
                                            <div>
                                                <h3 className="mb-4 font-[Poppins] text-[11px] font-semibold tracking-[0.2em] text-[#C6A66B] uppercase">
                                                    Key Features
                                                </h3>
                                                <ul className="space-y-2.5">
                                                    {featureList.map((feature) => (
                                                        <li
                                                            key={feature}
                                                            className="flex items-start gap-3 font-[Poppins] text-sm leading-relaxed text-[#F5F1E8]/90"
                                                        >
                                                            <span
                                                                aria-hidden="true"
                                                                className="mt-2 size-1 shrink-0 bg-[#C6A66B]"
                                                            />
                                                            <span>{feature}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        ) : null}

                                        {caseStudy.results && caseStudy.results.length > 0 ? (
                                            <div>
                                                <h3 className="mb-4 font-[Poppins] text-[11px] font-semibold tracking-[0.2em] text-[#C6A66B] uppercase">
                                                    Outcome
                                                </h3>
                                                <ul className="space-y-2.5">
                                                    {caseStudy.results.map((result) => (
                                                        <li
                                                            key={result}
                                                            className="flex items-start gap-3 font-[Poppins] text-sm leading-relaxed text-[#F5F1E8]/90"
                                                        >
                                                            <span
                                                                aria-hidden="true"
                                                                className="mt-2 size-1 shrink-0 bg-[#C6A66B]"
                                                            />
                                                            <span>{result}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        ) : null}
                                    </div>
                                ) : null}

                                <div className="mt-12 flex items-center justify-end border-t border-[#303030] pt-6">
                                    <form method="dialog">
                                        <button
                                            type="submit"
                                            value="close"
                                            className="cursor-pointer font-[Poppins] text-[11px] font-medium tracking-[0.16em] text-[#A1A1A1] uppercase underline decoration-[#303030] underline-offset-4 transition-colors hover:text-[#C6A66B] hover:decoration-[#C6A66B]"
                                        >
                                            Return to Selected Work
                                        </button>
                                    </form>
                                </div>
                            </section>
                        ) : null}
                    </main>
                </div>
            ) : null}
        </dialog>
    );
}
