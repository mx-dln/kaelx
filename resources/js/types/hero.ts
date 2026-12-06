export type HeroNavigationLink = {
    label: string;
    href: string;
};

export type HeroBackgroundConfig = {
    background_image: string | null;
    show_waves: boolean;
    show_glow: boolean;
    show_dots: boolean;
    show_corner_accents: boolean;
    glow_intensity: number;
    overlay_opacity: number;
};

export interface HeroSettingData {
    id: number | null;
    name: string;
    is_active: boolean;
    brand_logo: string | null;
    brand_name: string;
    brand_descriptor: string | null;
    navigation_links: HeroNavigationLink[];
    cta_label: string;
    cta_destination: string;
    eyebrow: string | null;
    first_heading: string;
    first_heading_image: string | null;
    script_heading: string;
    main_heading: string;
    designation: string;
    description: string;
    portrait_image: string | null;
    portrait_alt: string;
    experience_value: string;
    experience_label: string;
    projects_value: string;
    projects_label: string;
    background_config: HeroBackgroundConfig;
    updated_at?: string | null;
}
