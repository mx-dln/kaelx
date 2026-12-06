import { type PortfolioProject, type ProjectFilterCategory } from '@/types';

export const PROJECT_FILTERS: { id: ProjectFilterCategory; label: string }[] = [
    { id: 'all', label: 'ALL WORK' },
    { id: 'websites', label: 'WEBSITES' },
    { id: 'landing-pages-funnels', label: 'LANDING PAGES & FUNNELS' },
    { id: 'web-applications', label: 'WEB APPLICATIONS' },
    { id: 'saas-systems', label: 'SAAS & SYSTEMS' },
    { id: 'experiments', label: 'EXPERIMENTS' },
];

export const TECH_LOGO_MAP: Record<string, string> = {
    PHP: '/images/tech/color/php.svg',
    JavaScript: '/images/tech/color/javascript.svg',
    TypeScript: '/images/tech/color/typescript.svg',
    Python: '/images/tech/color/python.svg',
    HTML5: '/images/tech/color/html5.svg',
    CSS3: '/images/tech/color/css3.svg',
    Laravel: '/images/tech/color/laravel.svg',
    'Laravel 13': '/images/tech/color/laravel.svg',
    React: '/images/tech/color/react.svg',
    'React 19': '/images/tech/color/react.svg',
    Livewire: '/images/tech/color/livewire.svg',
    Filament: '/images/tech/color/filament.svg',
    'Tailwind CSS': '/images/tech/color/tailwindcss.svg',
    'Tailwind CSS v4': '/images/tech/color/tailwindcss.svg',
    'Node.js': '/images/tech/color/nodejs.svg',
    Vite: '/images/tech/color/vite.svg',
    MySQL: '/images/tech/color/mysql.svg',
    Flutter: '/images/tech/color/flutter.svg',
    Flask: '/images/tech/color/flask.svg',
    WordPress: '/images/tech/color/wordpress.svg',
    Elementor: '/images/tech/color/elementor.svg',
    Divi: '/images/tech/color/divi.svg',
    GoHighLevel: '/images/tech/color/gohighlevel.svg',
    Shopify: '/images/tech/color/shopify.svg',
    Figma: '/images/tech/color/figma.svg',
    Mailchimp: '/images/tech/color/mailchimp.svg',
    Klaviyo: '/images/tech/color/klaviyo.svg',
};

const projectImage = (slug: string) => `/images/projects/${slug}.webp`;

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
    {
        id: 'vendora-pos',
        slug: 'vendora-pos',
        title: 'Vendora POS',
        description:
            'A modern point-of-sale and inventory management platform designed to streamline retail operations, payments, suppliers, purchasing, and business reporting.',
        category: 'web-applications',
        categories: ['web-applications', 'saas-systems'],
        categoryLabel: 'Web Application',
        projectType: 'Personal Product',
        technologies: ['Laravel 13', 'React 19', 'Inertia.js v3', 'TypeScript', 'Tailwind CSS v4'],
        thumbnail: null,
        gallery: [],
        featuredImage: projectImage('vendora-pos'),
        imageAlt: 'Vendora POS interface screenshot',
        projectUrl: null,
        caseStudyUrl: null,
        featured: true,
        published: true,
        year: '2026',
        features: [
            'Product management',
            'Barcode scanning',
            'Shopping cart',
            'Cash, GCash, and Maya payment options',
            'Discounts',
            'Inventory management',
            'Purchase orders',
            'Supplier management',
            'Loyalty features',
            'Business reports',
            'AI assistant',
        ],
        caseStudy: {
            overview:
                'Vendora POS is a full-stack retail operations and point-of-sale platform built to unify checkout speed, real-time inventory control, purchasing, and operational reporting in a single web application.',
            objective:
                'Deliver an intuitive, fast checkout and back-office workflow tailored to modern retail stores—supporting local payment methods like Cash, GCash, and Maya alongside end-to-end stock and supplier management.',
            problem:
                'Many small-to-midsize retail operations rely on disconnected spreadsheets, basic cash registers, and separate inventory logs, creating manual reconciliation errors and delayed visibility into stock levels.',
            role: [
                'Product architecture & database modeling',
                'UI/UX design & design system implementation',
                'Full-stack Laravel, React & Inertia.js engineering',
                'POS checkout, reporting & AI assistant integration',
            ],
            designApproach:
                'Focused on high-contrast, low-friction operator workflows with clear visual hierarchy between the active cart, barcode scan input, payment tender modal, and inventory dashboards.',
            developmentApproach:
                'Architected on Laravel 13, React 19, Inertia.js v3, TypeScript, and Tailwind CSS v4 with transactional stock adjustments, structured purchase-order pipelines, supplier records, loyalty tracking, and modular reporting views.',
            features: [
                'Product management & catalog organization',
                'Barcode scanning & responsive shopping cart',
                'Cash, GCash, and Maya payment options with discounts',
                'Real-time inventory tracking, purchase orders, and supplier management',
                'Customer loyalty features, business reports, and built-in AI assistant',
            ],
        },
    },
    {
        id: 'kliniq',
        slug: 'kliniq',
        title: 'KlinIQ',
        description:
            'A multi-specialty clinic SaaS platform designed to support different healthcare specialties through isolated tenant environments, subscriptions, and specialty-specific clinic experiences.',
        category: 'saas-systems',
        categories: ['saas-systems', 'web-applications'],
        categoryLabel: 'SaaS / Healthcare Software',
        projectType: 'Personal Product',
        technologies: ['Laravel', 'React', 'Multi-tenant Architecture', 'MySQL'],
        thumbnail: null,
        gallery: [],
        featuredImage: projectImage('kliniq'),
        imageAlt: 'KlinIQ clinic management interface screenshot',
        projectUrl: null,
        caseStudyUrl: null,
        featured: true,
        published: true,
        year: '2025—2026',
        features: [
            'Multi-tenant architecture',
            'Central management database',
            'Tenant-specific environments',
            'Subscription management',
            'Demo environments',
            'Automated demo resets',
        ],
        caseStudy: {
            overview:
                'KlinIQ is a multi-tenant healthcare SaaS platform architected to serve clinics across multiple medical specialties while maintaining strict tenant data isolation and tailored operational workflows.',
            objective:
                'Build a scalable SaaS foundation where each clinic operates in an isolated tenant environment managed from a central subscription and provisioning control plane.',
            problem:
                'Generic single-database clinic tools struggle with data isolation, specialty-specific customization, and safe hands-on product evaluation without risking production data.',
            role: [
                'Multi-tenant system architecture',
                'Central database & tenant provisioning design',
                'Subscription lifecycle & demo reset automation',
                'Frontend workspace & specialty experience design',
            ],
            designApproach:
                'Created clean, clinical-grade workspaces that adapt terminology and workflows per specialty while keeping navigation predictable for clinic administrators and staff.',
            developmentApproach:
                'Built with Laravel and React using a central management database paired with isolated tenant environments, subscription plan enforcement, and scheduled automated demo environment resets.',
            features: [
                'Multi-tenant architecture with strict tenant isolation',
                'Central management database for tenant & plan oversight',
                'Specialty-specific tenant environments',
                'Subscription management workflows',
                'Interactive demo environments with automated resets',
            ],
        },
    },
    {
        id: 'goldbrooks',
        slug: 'goldbrooks',
        title: 'Goldbrooks',
        description:
            'A professional business website built with attention to visual hierarchy, responsive layouts, and a polished user experience.',
        category: 'websites',
        categories: ['websites'],
        categoryLabel: 'Website Development',
        projectType: 'Client Work',
        platform: 'WordPress',
        builder: 'Elementor',
        technologies: ['WordPress', 'Elementor', 'CSS3', 'Responsive Design'],
        thumbnail: null,
        gallery: [],
        featuredImage: projectImage('goldbrooks'),
        imageAlt: 'Goldbrooks website screenshot',
        projectUrl: 'https://goldbrooks.com/home-v2/',
        caseStudyUrl: null,
        featured: true,
        published: true,
        year: '2025',
        caseStudy: {
            overview:
                'Goldbrooks is a client business website crafted on WordPress and Elementor to present the brand with executive clarity, disciplined spacing, and responsive reliability across devices.',
            objective:
                'Translate the brand positioning into a refined, easy-to-navigate corporate web presence that communicates credibility on desktop, tablet, and mobile.',
            problem:
                'Needed a structured, polished web layout that organizes key business information clearly while remaining straightforward for the client team to maintain inside WordPress.',
            role: [
                'Layout implementation & visual hierarchy refinement',
                'Elementor page assembly & reusable section styling',
                'Responsive breakpoint calibration across devices',
            ],
            designApproach:
                'Emphasized clean typographic scale, balanced section pacing, and clear calls to action so visitors can scan offerings effortlessly.',
            developmentApproach:
                'Implemented in WordPress using Elementor with modular section templates, clean responsive rules, and maintainable content blocks.',
        },
    },
    {
        id: 'boost-digital',
        slug: 'boost-digital',
        title: 'Boost Digital',
        description:
            'A digital marketing website designed to communicate services through a structured, visually engaging web experience.',
        category: 'websites',
        categories: ['websites'],
        categoryLabel: 'Website Development',
        projectType: 'Client Work',
        platform: 'WordPress',
        builder: 'Elementor',
        technologies: ['WordPress', 'Elementor', 'CSS3', 'UI/UX Design'],
        thumbnail: null,
        gallery: [],
        featuredImage: projectImage('boost-digital'),
        imageAlt: 'Boost Digital website screenshot',
        projectUrl: 'https://rockstar.boostdigital.com/',
        caseStudyUrl: null,
        featured: false,
        published: true,
        year: '2025',
        caseStudy: {
            overview:
                'Boost Digital is a digital marketing agency website built on WordPress and Elementor to highlight service offerings with energetic visual rhythm and clear conversion pathways.',
            objective:
                'Present digital marketing services in a structured, visually compelling layout that guides prospective clients cleanly toward inquiry actions.',
            problem:
                'Marketing service sites often become text-heavy or visually cluttered; the layout needed clear section storytelling and responsive consistency.',
            role: [
                'WordPress & Elementor build',
                'Service section architecture & visual polish',
                'Cross-device responsiveness & QA',
            ],
            designApproach:
                'Used high-contrast visual blocks, scannable service breakdowns, and bold directional typography to keep attention focused on value propositions.',
            developmentApproach:
                'Built with WordPress and Elementor using structured reusable containers and responsive spacing controls for consistent rendering across screen sizes.',
        },
    },
    {
        id: 'helloweb',
        slug: 'helloweb',
        title: 'HelloWeb',
        description:
            'An AI-assisted visual website builder concept designed to simplify website creation through reusable components, visual editing, and intelligent content generation.',
        category: 'web-applications',
        categories: ['web-applications', 'experiments'],
        categoryLabel: 'Web Application / Website Builder',
        projectType: 'Personal Product',
        technologies: ['Laravel 13', 'React 19', 'Inertia.js v3', 'TypeScript', 'Tailwind CSS v4'],
        thumbnail: null,
        gallery: [],
        featuredImage: projectImage('helloweb'),
        imageAlt: 'HelloWeb application interface screenshot',
        projectUrl: null,
        caseStudyUrl: null,
        featured: false,
        published: true,
        year: '2026',
        features: [
            'Visual website editor',
            'Drag-and-drop concepts',
            'Responsive editing',
            'Reusable components',
            'AI integration',
            'Website management',
        ],
        caseStudy: {
            overview:
                'HelloWeb explores an AI-assisted visual website building experience that pairs structured reusable UI blocks with live responsive editing and intelligent content generation.',
            objective:
                'Simplify site assembly by combining component-based visual editing with AI-assisted drafting inside a modern Laravel and React workspace.',
            problem:
                'Traditional website builders either sacrifice code structure for freeform placement or remain too rigid for rapid landing page iteration.',
            role: [
                'Product concept & editor UX architecture',
                'Reusable block schema & responsive preview controls',
                'Full-stack Laravel 13, React 19 & AI integration prototyping',
            ],
            designApproach:
                'Designed a focused visual canvas with clear property inspectors, responsive viewport toggles, and modular section presets.',
            developmentApproach:
                'Engineered with Laravel 13, React 19, Inertia.js v3, TypeScript, and Tailwind CSS v4 using typed component definitions and structured site-management models.',
            features: [
                'Visual website editor with live preview',
                'Drag-and-drop layout composition concepts',
                'Responsive viewport editing',
                'Reusable component library & website management',
                'AI-assisted content generation',
            ],
        },
    },
    {
        id: 'graphify',
        slug: 'graphify',
        title: 'Graphify',
        description:
            'A project and knowledge management platform combining structured project information, intelligent search, relationships, and AI-assisted knowledge retrieval.',
        category: 'web-applications',
        categories: ['web-applications', 'saas-systems', 'experiments'],
        categoryLabel: 'Web Application / AI & Productivity',
        projectType: 'Personal Product',
        technologies: ['Laravel', 'React', 'TypeScript', 'AI Integration'],
        thumbnail: null,
        gallery: [],
        featuredImage: projectImage('graphify'),
        imageAlt: 'Graphify application interface screenshot',
        projectUrl: null,
        caseStudyUrl: null,
        featured: false,
        published: true,
        year: '2025—2026',
        features: [
            'Project management',
            'Tasks and activities',
            'Knowledge management',
            'Decisions',
            'Intelligent search',
            'Knowledge relationships',
            'AI agents',
            'API management',
        ],
        caseStudy: {
            overview:
                'Graphify unifies project tracking and organizational memory by connecting tasks, decisions, and documentation through explicit knowledge relationships and AI-assisted retrieval.',
            objective:
                'Enable teams and builders to query project context, decisions, and related artifacts quickly rather than hunting across fragmented tools.',
            problem:
                'Project tasks often live separately from architectural decisions and documentation, causing context loss as projects grow.',
            role: [
                'System & knowledge-graph data modeling',
                'React & TypeScript workspace design',
                'Search, AI agent workflows & API management architecture',
            ],
            designApproach:
                'Balanced structured project views with relationship-aware knowledge inspection so users can move effortlessly from tasks to underlying decisions.',
            developmentApproach:
                'Built on Laravel, React, and TypeScript with structured entity relationships, intelligent search indexing, AI agent orchestration, and API key management.',
            features: [
                'Project management, tasks, and activity tracking',
                'Structured knowledge base & decision logs',
                'Knowledge relationships & intelligent search',
                'AI agents & API management',
            ],
        },
    },
    {
        id: 'gohighlevel-websites-funnels',
        slug: 'gohighlevel-websites-funnels',
        title: 'GoHighLevel Websites & Funnels',
        description:
            'Marketing websites, conversion-focused landing pages, and funnel experiences built for business and lead-generation workflows.',
        category: 'landing-pages-funnels',
        categories: ['landing-pages-funnels', 'websites'],
        categoryLabel: 'Landing Pages & Funnels',
        projectType: 'Client Work',
        platform: 'GoHighLevel',
        technologies: ['GoHighLevel', 'Landing Pages', 'Lead Funnels', 'CRM Automation'],
        thumbnail: null,
        gallery: [],
        featuredImage: projectImage('gohighlevel-websites-funnels'),
        imageAlt: 'GoHighLevel website and funnel project screenshot',
        projectUrl: null,
        caseStudyUrl: null,
        featured: false,
        published: true,
        year: '2024—2026',
        caseStudy: {
            overview:
                'A curated collection of marketing websites, multi-step lead-generation funnels, and CRM-connected landing pages engineered inside GoHighLevel for business growth workflows.',
            objective:
                'Build responsive, conversion-oriented funnel pages tightly integrated with GoHighLevel forms, calendars, pipelines, and automated follow-up workflows.',
            problem:
                'Businesses running paid or organic campaigns often lose leads when landing pages are visually inconsistent or disconnected from CRM automation.',
            role: [
                'Funnel & landing page UI layout',
                'GoHighLevel builder implementation & mobile optimization',
                'Form, calendar & CRM workflow integration',
            ],
            designApproach:
                'Prioritized above-the-fold clarity, clean visual contrast, structured offer presentation, and friction-free lead capture across mobile and desktop.',
            developmentApproach:
                'Constructed modular GoHighLevel templates with custom CSS refinements and clean CRM trigger wiring for reliable lead capture.',
        },
    },
    {
        id: 'wordpress-divi-projects',
        slug: 'wordpress-divi-projects',
        title: 'WordPress Divi Projects',
        description:
            'A collection of WordPress websites built with Divi, translating different business requirements into functional and responsive digital experiences.',
        category: 'websites',
        categories: ['websites'],
        categoryLabel: 'Website Development',
        projectType: 'Client Work',
        platform: 'WordPress',
        builder: 'Divi',
        technologies: ['WordPress', 'Divi', 'CSS3', 'Responsive Design'],
        thumbnail: null,
        gallery: [],
        featuredImage: projectImage('wordpress-divi-projects'),
        imageAlt: 'WordPress Divi website project screenshot',
        projectUrl: null,
        caseStudyUrl: null,
        featured: false,
        published: true,
        year: '2024—2025',
        caseStudy: {
            overview:
                'A portfolio collection of business websites implemented in WordPress with Divi, tailored to diverse client content structures, brand identities, and responsive layout needs.',
            objective:
                'Deliver dependable, easily editable WordPress sites that reflect each business identity without sacrificing layout cleanliness across devices.',
            problem:
                'Clients needed flexible sites their internal teams could update safely in Divi while keeping typography, spacing, and mobile layouts consistent.',
            role: [
                'WordPress theme setup & Divi layout engineering',
                'Custom CSS styling & responsive breakpoint tuning',
                'Content structure & site handoff readiness',
            ],
            designApproach:
                'Applied disciplined grid spacing, clear typography scales, and reusable Divi presets to maintain visual consistency across pages.',
            developmentApproach:
                'Built with WordPress and Divi using global styles, reusable library sections, and lightweight custom CSS overrides where precision was required.',
        },
    },
    {
        id: 'smart-inventory-system',
        slug: 'smart-inventory-system',
        title: 'Smart Inventory System',
        description:
            'An inventory management application designed for the ISU-Cauayan Food Innovation Center to support organized inventory tracking and operational management.',
        category: 'web-applications',
        categories: ['web-applications', 'saas-systems'],
        categoryLabel: 'Business Software',
        projectType: 'Institutional Project',
        technologies: ['PHP', 'MySQL', 'Tailwind CSS'],
        thumbnail: null,
        gallery: [],
        featuredImage: projectImage('smart-inventory-system'),
        imageAlt: 'Smart Inventory application interface screenshot',
        projectUrl: null,
        caseStudyUrl: null,
        featured: false,
        published: true,
        year: '2024',
        caseStudy: {
            overview:
                'An institutional inventory management web application built for the ISU-Cauayan Food Innovation Center to centralize item tracking, stock visibility, and day-to-day operational records.',
            objective:
                'Replace manual inventory sheets with an organized, searchable web application tailored to the operational workflow of the Food Innovation Center.',
            problem:
                'Manual stock tracking made it difficult to maintain accurate item histories, monitor current quantities, and retrieve records quickly during daily operations.',
            role: [
                'Requirements gathering & relational database design',
                'PHP & MySQL backend implementation',
                'Tailwind CSS operational dashboard UI',
            ],
            designApproach:
                'Designed a straightforward, readable interface focused on fast item lookup, clear stock status indicators, and minimal operator training.',
            developmentApproach:
                'Developed with PHP, MySQL, and Tailwind CSS with structured relational tables, clean CRUD workflows, and organized operational views.',
        },
    },
];
