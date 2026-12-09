export type ProjectFilterCategory =
    | 'all'
    | 'websites'
    | 'landing-pages-funnels'
    | 'web-applications'
    | 'saas-systems'
    | 'experiments';

export type ProjectCategorySlug = Exclude<ProjectFilterCategory, 'all'>;

export type ProjectType =
    | 'Client Work'
    | 'Personal Product'
    | 'Personal Product / Concept'
    | 'Institutional Project';

export type ProjectGalleryItem = {
    src: string | null;
    alt: string;
    caption?: string;
};

export type ProjectCaseStudy = {
    overview: string;
    objective: string;
    problem: string;
    role: string[];
    designApproach: string;
    developmentApproach: string;
    features?: string[];
    results?: string[];
};

export type PortfolioProject = {
    id: string;
    slug: string;
    title: string;
    description: string;
    category: ProjectCategorySlug;
    categories: ProjectCategorySlug[];
    categoryLabel: string;
    projectType: ProjectType;
    platform?: string;
    builder?: string;
    technologies: string[];
    thumbnail: string | null;
    gallery: ProjectGalleryItem[];
    featuredImage: string | null;
    logoImage?: string | null;
    isLogoVisual?: boolean;
    imageAlt: string;
    projectUrl: string | null;
    caseStudyUrl: string | null;
    status?: string | null;
    impact?: string | null;
    featured: boolean;
    published: boolean;
    year: string;
    features?: string[];
    caseStudy: ProjectCaseStudy | null;
};
