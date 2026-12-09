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
const projectLogo = (slug: string) => `/images/projects/logos/${slug}.webp`;

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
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
    {
        id: 'online-voting-system',
        slug: 'online-voting-system',
        title: 'Online Voting System',
        description:
            'Secure online voting platform for Isabela State University - Cauayan Campus student elections and vote tabulation.',
        category: 'web-applications',
        categories: ['web-applications'],
        categoryLabel: 'Web App',
        projectType: 'Institutional Project',
        technologies: ['Laravel', 'PHP', 'MySQL', 'RBAC'],
        thumbnail: projectImage('online-voting-system'),
        gallery: [
            {
                src: projectLogo('online-voting-system'),
                alt: 'Online Voting System original seal',
                caption: 'Original institutional seal from michael-deleon.online',
            },
        ],
        featuredImage: projectImage('online-voting-system'),
        logoImage: projectLogo('online-voting-system'),
        imageAlt: 'Online Voting System interface mockup showing candidate cards, election details, and live results',
        projectUrl: null,
        caseStudyUrl: null,
        status: 'Shipped',
        impact: 'Supported election management with controlled access, tabulation, and a cleaner voting flow.',
        featured: true,
        published: true,
        year: '2025',
        caseStudy: {
            overview:
                'Secure online voting platform for Isabela State University - Cauayan Campus student elections and vote tabulation.',
            objective:
                'Provide controlled voter access, reliable ballot submission, and accurate vote tabulation for campus student elections.',
            problem:
                'Campus elections required a structured digital voting workflow with role-based access control and verifiable vote counting.',
            role: ['Full-stack Laravel & PHP development', 'MySQL ballot & tabulation schema', 'Role-based access control (RBAC)'],
            designApproach:
                'Designed a clear, guided voting flow so students can review candidates and cast ballots without confusion.',
            developmentApproach:
                'Built with Laravel, PHP, MySQL, and RBAC to enforce single-vote eligibility and real-time election tabulation.',
            results: ['Supported election management with controlled access, tabulation, and a cleaner voting flow.'],
        },
    },
    {
        id: 'enshopreneur',
        slug: 'enshopreneur',
        title: 'EnShopreneur',
        description:
            'Multi-vendor e-commerce platform enabling entrepreneurs and small businesses to manage products, orders, and online sales.',
        category: 'web-applications',
        categories: ['web-applications', 'websites'],
        categoryLabel: 'E-commerce',
        projectType: 'Personal Product',
        technologies: ['Laravel', 'MySQL', 'Payments', 'Tailwind CSS'],
        thumbnail: projectImage('enshopreneur'),
        gallery: [
            {
                src: projectLogo('enshopreneur'),
                alt: 'EnShopreneur original brand mark',
                caption: 'Original EnShopreneur mark from michael-deleon.online',
            },
        ],
        featuredImage: projectImage('enshopreneur'),
        logoImage: projectLogo('enshopreneur'),
        imageAlt: 'EnShopreneur e-commerce storefront mockup with product grid, shopping cart, and checkout',
        projectUrl: 'https://enshopreneur.shop',
        caseStudyUrl: null,
        status: 'Live',
        impact: 'Gave sellers a centralized catalog, order, and transaction experience.',
        featured: true,
        published: true,
        year: '2024—2025',
        caseStudy: {
            overview:
                'Multi-vendor e-commerce platform enabling entrepreneurs and small businesses to manage products, orders, and online sales.',
            objective:
                'Give sellers a centralized catalog, order, and transaction experience on a unified storefront.',
            problem:
                'Small businesses and student entrepreneurs needed an accessible multi-vendor storefront without complex setup overhead.',
            role: ['Full-stack Laravel engineering', 'MySQL catalog & order modeling', 'Payment flow & Tailwind CSS UI'],
            designApproach:
                'Focused on clean product discovery for shoppers and straightforward order management for vendors.',
            developmentApproach:
                'Implemented with Laravel, MySQL, integrated payment workflows, and Tailwind CSS.',
            results: ['Gave sellers a centralized catalog, order, and transaction experience.'],
        },
    },
    {
        id: 'vaccination-management-system',
        slug: 'vaccination-management-system',
        title: 'Vaccination Management System',
        description: 'RHU platform for automated scheduling, patient management, and SMS notifications.',
        category: 'saas-systems',
        categories: ['saas-systems', 'web-applications'],
        categoryLabel: 'Healthcare',
        projectType: 'Institutional Project',
        technologies: ['Laravel', 'MySQL', 'SMS API', 'DataTables'],
        thumbnail: projectImage('vaccination-management-system'),
        gallery: [
            {
                src: projectLogo('vaccination-management-system'),
                alt: 'Vaccination Management System original mark',
                caption: 'Original RHU Care mark from michael-deleon.online',
            },
        ],
        featuredImage: projectImage('vaccination-management-system'),
        logoImage: projectLogo('vaccination-management-system'),
        imageAlt: 'Vaccination Management System healthcare dashboard mockup with patient records, schedule, and statistics',
        projectUrl: 'https://district1-web-healthcare.online',
        caseStudyUrl: null,
        status: 'Live',
        impact: 'Reduced manual vaccination tracking and improved patient follow-up workflows.',
        featured: true,
        published: true,
        year: '2024',
        caseStudy: {
            overview: 'RHU platform for automated scheduling, patient management, and SMS notifications.',
            objective: 'Streamline Rural Health Unit vaccination scheduling, patient records, and follow-up reminders.',
            problem: 'Manual vaccination logs slowed down patient tracking and follow-up dose coordination.',
            role: ['Laravel backend & patient registry', 'MySQL data modeling', 'SMS API & DataTables integration'],
            designApproach:
                'Structured searchable patient tables and clear schedule statuses for health unit staff.',
            developmentApproach:
                'Developed with Laravel, MySQL, SMS API notifications, and DataTables for fast clinical record filtering.',
            results: ['Reduced manual vaccination tracking and improved patient follow-up workflows.'],
        },
    },
    {
        id: 'schedulera',
        slug: 'schedulera',
        title: 'Schedulera',
        description:
            'Hourly hotel booking platform that streamlines room reservations and booking management for accommodation providers.',
        category: 'saas-systems',
        categories: ['saas-systems', 'web-applications'],
        categoryLabel: 'Booking Platform',
        projectType: 'Personal Product',
        technologies: ['Laravel', 'React', 'MySQL', 'FullCalendar'],
        thumbnail: projectImage('schedulera'),
        gallery: [
            {
                src: projectLogo('schedulera'),
                alt: 'Schedulera original brand mark',
                caption: 'Original Schedulera mark from michael-deleon.online',
            },
        ],
        featuredImage: projectImage('schedulera'),
        logoImage: projectLogo('schedulera'),
        imageAlt: 'Schedulera hourly hotel booking interface mockup with room availability calendar',
        projectUrl: 'https://schedulera.online',
        caseStudyUrl: null,
        status: 'Live',
        impact: 'Made short-stay reservation operations easier to manage from one system.',
        featured: true,
        published: true,
        year: '2025—2026',
        caseStudy: {
            overview:
                'Hourly hotel booking platform that streamlines room reservations and booking management for accommodation providers.',
            objective: 'Make short-stay reservation operations easier to manage from one unified calendar and booking system.',
            problem:
                'Short-stay accommodations often manage hourly room turnover manually, risking double-bookings and scheduling gaps.',
            role: ['Full-stack Laravel & React engineering', 'MySQL reservation modeling', 'FullCalendar schedule integration'],
            designApproach:
                'Built around a visual timeline calendar so staff can inspect room availability and hourly slots at a glance.',
            developmentApproach:
                'Engineered with Laravel, React, MySQL, and FullCalendar for conflict-free hourly slot reservations.',
            results: ['Made short-stay reservation operations easier to manage from one system.'],
        },
    },
    {
        id: 'tcr-airconditioning',
        slug: 'tcr-airconditioning',
        title: 'TCR Airconditioning',
        description:
            'Business management system for service requests, quotations, transactions, and operational records.',
        category: 'web-applications',
        categories: ['web-applications', 'saas-systems'],
        categoryLabel: 'Business System',
        projectType: 'Client Work',
        technologies: ['Laravel', 'MySQL', 'Quotations', 'Operations'],
        thumbnail: projectImage('tcr-airconditioning'),
        gallery: [
            {
                src: projectLogo('tcr-airconditioning'),
                alt: 'TCR Airconditioning original brand mark',
                caption: 'Original TCR Airconditioning mark from michael-deleon.online',
            },
        ],
        featuredImage: projectImage('tcr-airconditioning'),
        logoImage: projectLogo('tcr-airconditioning'),
        imageAlt: 'TCR Airconditioning service request, quotation, and operations dashboard mockup',
        projectUrl: 'https://tcr-airconditioning.com/',
        caseStudyUrl: null,
        status: 'Live',
        impact: 'Moved service operations into a searchable, trackable business workflow.',
        featured: false,
        published: true,
        year: '2026',
        caseStudy: {
            overview:
                'Business management system for service requests, quotations, transactions, and operational records.',
            objective: 'Move HVAC service operations into a searchable, trackable business workflow.',
            problem:
                'Paper-based service requests and standalone quotation sheets made transaction tracking slow across jobs.',
            role: ['Laravel system architecture', 'MySQL service & quotation records', 'Operational workflow UI'],
            designApproach:
                'Prioritized fast lookup of customer requests, quotation statuses, and completed service transactions.',
            developmentApproach:
                'Built with Laravel and MySQL to connect service intake, quotation generation, and transaction logs.',
            results: ['Moved service operations into a searchable, trackable business workflow.'],
        },
    },
    {
        id: 'linkride',
        slug: 'linkride',
        title: 'LinkRide',
        description:
            'Rider communication platform for real-time voice communication between motorcycle riders using wireless headsets and local network connectivity.',
        category: 'experiments',
        categories: ['experiments', 'web-applications'],
        categoryLabel: 'Mobile Product',
        projectType: 'Personal Product',
        technologies: ['Flutter', 'Realtime Audio', 'Local Network', 'UX'],
        thumbnail: projectImage('linkride'),
        gallery: [
            {
                src: projectLogo('linkride'),
                alt: 'LinkRide original brand mark',
                caption: 'Original LinkRide mark from michael-deleon.online',
            },
        ],
        featuredImage: projectImage('linkride'),
        logoImage: projectLogo('linkride'),
        imageAlt: 'LinkRide mobile app interface mockup showing rider group intercom and local mesh status',
        projectUrl: null,
        caseStudyUrl: null,
        status: 'In development',
        impact: 'Focuses on mobile-first rider group management and low-friction ride communication.',
        featured: false,
        published: true,
        year: '2026',
        caseStudy: {
            overview:
                'Rider communication platform for real-time voice communication between motorcycle riders using wireless headsets and local network connectivity.',
            objective:
                'Deliver mobile-first rider group management and low-friction ride communication over local networks.',
            problem:
                'Group motorcycle rides often lose cellular coverage on rural routes where riders still need reliable voice coordination.',
            role: ['Flutter mobile engineering', 'Realtime audio & local network prototyping', 'Rider-first UX design'],
            designApproach:
                'Designed large, gloved-friendly controls and minimal pairing steps for active riding conditions.',
            developmentApproach:
                'Built in Flutter with real-time audio streaming and local network peer discovery.',
            results: ['Focuses on mobile-first rider group management and low-friction ride communication.'],
        },
    },
    {
        id: 'orin-ai',
        slug: 'orin-ai',
        title: 'Orin AI',
        description:
            'AI-powered virtual assistant for conversational support, productivity tasks, intelligent workflows, and automation experiments.',
        category: 'experiments',
        categories: ['experiments', 'web-applications'],
        categoryLabel: 'AI Assistant',
        projectType: 'Personal Product',
        technologies: ['OpenAI API', 'Ollama', 'LangChain', 'Speech'],
        thumbnail: projectImage('orin-ai'),
        gallery: [
            {
                src: projectLogo('orin-ai'),
                alt: 'Orin AI original brand mark',
                caption: 'Original Orin AI mark from michael-deleon.online',
            },
        ],
        featuredImage: projectImage('orin-ai'),
        logoImage: projectLogo('orin-ai'),
        imageAlt: 'Orin AI assistant workspace mockup with conversational cards and automation pipeline',
        projectUrl: null,
        caseStudyUrl: null,
        status: 'In development',
        impact: 'Explores prompt engineering, AI integration, and workflow automation for everyday productivity.',
        featured: false,
        published: true,
        year: '2026',
        caseStudy: {
            overview:
                'AI-powered virtual assistant for conversational support, productivity tasks, intelligent workflows, and automation experiments.',
            objective:
                'Explore prompt engineering, local/cloud LLM orchestration, speech interaction, and workflow automation.',
            problem:
                'Everyday productivity workflows often require bridging conversational commands with structured automation tasks.',
            role: ['AI workflow architecture', 'OpenAI API, Ollama & LangChain integration', 'Speech interaction prototyping'],
            designApproach:
                'Focused on responsive conversational feedback and modular task execution.',
            developmentApproach:
                'Integrated OpenAI API, Ollama local models, LangChain orchestration, and speech interfaces.',
            results: ['Explores prompt engineering, AI integration, and workflow automation for everyday productivity.'],
        },
    },
];
