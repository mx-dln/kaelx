import InputError from '@/components/input-error';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type HeroNavigationLink, type HeroSettingData, type SharedData } from '@/types';
import { Transition } from '@headlessui/react';
import { Head, router, useForm, usePage } from '@inertiajs/react';
import { ArrowDown, ArrowUp, ArrowUpRight, CheckCircle2, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { type FormEventHandler, useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Homepage Hero', href: '/admin/hero' },
];

interface HeroAdminPageProps {
    heroSettings: HeroSettingData[];
    activeHero: HeroSettingData;
    defaults: HeroSettingData;
}

type HeroFormState = {
    name: string;
    is_active: boolean;
    brand_logo: string;
    brand_logo_file: File | null;
    brand_name: string;
    brand_descriptor: string;
    navigation_links: HeroNavigationLink[];
    cta_label: string;
    cta_destination: string;
    eyebrow: string;
    first_heading: string;
    first_heading_image: string;
    first_heading_file: File | null;
    script_heading: string;
    main_heading: string;
    designation: string;
    description: string;
    portrait_image: string;
    portrait_file: File | null;
    portrait_alt: string;
    experience_value: string;
    experience_label: string;
    projects_value: string;
    projects_label: string;
    background_config: {
        background_image: string;
        show_waves: boolean;
        show_glow: boolean;
        show_dots: boolean;
        show_corner_accents: boolean;
        glow_intensity: number;
        overlay_opacity: number;
    };
    background_file: File | null;
}

function toFormState(source: HeroSettingData): HeroFormState {
    return {
        name: source.name ?? 'Default MDL Hero',
        is_active: source.is_active ?? true,
        brand_logo: source.brand_logo ?? '/images/hero/mdl-logo.png',
        brand_logo_file: null,
        brand_name: source.brand_name ?? 'MDL',
        brand_descriptor: source.brand_descriptor ?? 'Michael de Leon',
        navigation_links:
            source.navigation_links && source.navigation_links.length > 0
                ? source.navigation_links.map((item) => ({ label: item.label, href: item.href }))
                : [
                      { label: 'HOME', href: '#home' },
                      { label: 'WORK', href: '#work' },
                      { label: 'SERVICES', href: '#services' },
                      { label: 'LAB', href: '#lab' },
                      { label: 'ABOUT', href: '#about' },
                  ],
        cta_label: source.cta_label ?? "LET'S WORK",
        cta_destination: source.cta_destination ?? '#contact',
        eyebrow: source.eyebrow ?? '',
        first_heading: source.first_heading ?? 'MICHAEL',
        first_heading_image: source.first_heading_image ?? '',
        first_heading_file: null,
        script_heading: source.script_heading ?? 'Ideas to',
        main_heading: source.main_heading ?? 'REALITY',
        designation: source.designation ?? 'Developer · Designer · System Builder',
        description:
            source.description ??
            'I design, develop, and build digital solutions that turn ideas into real, scalable and impactful products.',
        portrait_image: source.portrait_image ?? '/images/hero/michael-portrait.png',
        portrait_file: null,
        portrait_alt: source.portrait_alt ?? 'Michael de Leon — Developer, Designer, and System Builder',
        experience_value: source.experience_value ?? '5+',
        experience_label: source.experience_label ?? 'Years Experience',
        projects_value: source.projects_value ?? '30+',
        projects_label: source.projects_label ?? 'Projects Delivered',
        background_config: {
            background_image: source.background_config?.background_image ?? '/images/hero/hero-bg.png',
            show_waves: source.background_config?.show_waves ?? true,
            show_glow: source.background_config?.show_glow ?? true,
            show_dots: source.background_config?.show_dots ?? true,
            show_corner_accents: source.background_config?.show_corner_accents ?? true,
            glow_intensity: source.background_config?.glow_intensity ?? 65,
            overlay_opacity: source.background_config?.overlay_opacity ?? 12,
        },
        background_file: null,
    };
}

export default function HeroAdminIndex({ heroSettings, activeHero, defaults }: HeroAdminPageProps) {
    const { flash } = usePage<SharedData>().props;
    const initialSetting = heroSettings[0] ?? activeHero ?? defaults;
    const [selectedId, setSelectedId] = useState<number | null>(initialSetting.id ?? null);

    const { data, setData, post, processing, errors, recentlySuccessful, clearErrors } = useForm<HeroFormState>(
        toFormState(initialSetting),
    );

    const fieldError = (key: string): string | undefined => (errors as Record<string, string | undefined>)[key];

    const selectConfiguration = (item: HeroSettingData) => {
        clearErrors();
        setSelectedId(item.id);
        setData(toFormState(item));
    };

    const startNewConfiguration = () => {
        clearErrors();
        setSelectedId(null);
        setData({
            ...toFormState(defaults),
            name: `MDL Hero Variant ${heroSettings.length + 1}`,
            is_active: true,
        });
    };

    const resetToDesignDefaults = () => {
        clearErrors();
        setData({
            ...toFormState(defaults),
            name: data.name || defaults.name,
            is_active: data.is_active,
        });
    };

    const updateNavLink = (index: number, key: keyof HeroNavigationLink, value: string) => {
        const next = data.navigation_links.map((link, idx) => (idx === index ? { ...link, [key]: value } : link));
        setData('navigation_links', next);
    };

    const addNavLink = () => {
        if (data.navigation_links.length >= 10) return;
        setData('navigation_links', [...data.navigation_links, { label: 'CONTACT', href: '#contact' }]);
    };

    const removeNavLink = (index: number) => {
        if (data.navigation_links.length <= 1) return;
        setData(
            'navigation_links',
            data.navigation_links.filter((_, idx) => idx !== index),
        );
    };

    const moveNavLink = (index: number, direction: -1 | 1) => {
        const target = index + direction;
        if (target < 0 || target >= data.navigation_links.length) return;
        const copy = [...data.navigation_links];
        const [moved] = copy.splice(index, 1);
        copy.splice(target, 0, moved);
        setData('navigation_links', copy);
    };

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        if (selectedId !== null) {
            post(route('admin.hero.update', selectedId), {
                forceFormData: true,
                preserveScroll: true,
            });
        } else {
            post(route('admin.hero.store'), {
                forceFormData: true,
                preserveScroll: true,
                onSuccess: (page) => {
                    const updatedItems = (page.props as unknown as HeroAdminPageProps).heroSettings;
                    if (updatedItems && updatedItems[0]?.id) {
                        setSelectedId(updatedItems[0].id);
                    }
                },
            });
        }
    };

    const handleActivate = (id: number) => {
        router.post(route('admin.hero.activate', id), {}, { preserveScroll: true });
    };

    const handleDelete = (id: number) => {
        router.delete(route('admin.hero.destroy', id), {
            preserveScroll: true,
            onSuccess: (page) => {
                const remaining = (page.props as unknown as HeroAdminPageProps).heroSettings;
                const next = remaining[0] ?? defaults;
                setSelectedId(next.id ?? null);
                setData(toFormState(next));
            },
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Homepage Hero Settings" />

            <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">Homepage Hero CMS</h1>
                        <p className="text-sm text-muted-foreground">
                            Configure the MDL homepage navigation, hero typography, portrait, statistics, and neon-lime background effects.
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                        <Button type="button" variant="outline" onClick={startNewConfiguration}>
                            <Plus className="mr-1.5 size-4" aria-hidden="true" />
                            New Configuration
                        </Button>
                        <Button variant="outline" asChild>
                            <a href={route('home')} target="_blank" rel="noreferrer">
                                View Live Homepage
                                <ArrowUpRight className="ml-1.5 size-4" aria-hidden="true" />
                            </a>
                        </Button>
                    </div>
                </div>

                {flash?.status && (
                    <div
                        role="status"
                        className="flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-700 dark:text-emerald-300"
                    >
                        <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
                        <span>
                            {flash.status === 'hero-created' && 'New hero configuration created.'}
                            {flash.status === 'hero-updated' && 'Hero settings saved and published.'}
                            {flash.status === 'hero-activated' && 'Selected hero configuration is now active on the homepage.'}
                            {flash.status === 'hero-deleted' && 'Hero configuration deleted.'}
                        </span>
                    </div>
                )}

                {/* Saved Configurations CRUD Bar */}
                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-base">Saved Hero Configurations</CardTitle>
                        <CardDescription>
                            Select a configuration to edit, switch the active homepage hero, or create additional presets.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {heroSettings.length === 0 ? (
                            <p className="text-sm text-muted-foreground">
                                No saved database records yet — the homepage is currently serving built-in MDL defaults. Save below to store your first configuration.
                            </p>
                        ) : (
                            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                                {heroSettings.map((item) => {
                                    const isSelected = selectedId === item.id;
                                    return (
                                        <div
                                            key={item.id ?? item.name}
                                            className={`flex flex-col justify-between gap-3 rounded-lg border p-3.5 transition ${
                                                isSelected ? 'border-primary bg-accent/40' : 'border-border'
                                            }`}
                                        >
                                            <div className="flex items-start justify-between gap-2">
                                                <div>
                                                    <p className="font-medium leading-snug">{item.name}</p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {item.experience_value} · {item.projects_value}
                                                    </p>
                                                </div>
                                                {item.is_active && <Badge className="bg-lime-500 text-black hover:bg-lime-400">Active</Badge>}
                                            </div>
                                            <div className="flex flex-wrap items-center gap-2">
                                                <Button
                                                    type="button"
                                                    size="sm"
                                                    variant={isSelected ? 'default' : 'secondary'}
                                                    onClick={() => selectConfiguration(item)}
                                                >
                                                    {isSelected ? 'Editing' : 'Edit'}
                                                </Button>
                                                {!item.is_active && item.id !== null && (
                                                    <Button type="button" size="sm" variant="outline" onClick={() => handleActivate(item.id!)}>
                                                        Set Active
                                                    </Button>
                                                )}
                                                {item.id !== null && (
                                                    <Button
                                                        type="button"
                                                        size="sm"
                                                        variant="ghost"
                                                        className="ml-auto text-destructive hover:text-destructive"
                                                        onClick={() => handleDelete(item.id!)}
                                                        aria-label={`Delete ${item.name}`}
                                                    >
                                                        <Trash2 className="size-4" aria-hidden="true" />
                                                    </Button>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </CardContent>
                </Card>

                <form onSubmit={submit} className="space-y-6">
                    {/* Profile Metadata */}
                    <Card>
                        <CardHeader>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div>
                                    <CardTitle className="text-base">
                                        {selectedId !== null ? `Edit Configuration #${selectedId}` : 'Create New Hero Configuration'}
                                    </CardTitle>
                                    <CardDescription>Profile label and publication state</CardDescription>
                                </div>
                                <Button type="button" variant="outline" size="sm" onClick={resetToDesignDefaults}>
                                    <RotateCcw className="mr-1.5 size-3.5" aria-hidden="true" />
                                    Load Design Defaults
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent className="grid gap-6 md:grid-cols-2">
                            <div className="grid gap-2">
                                <Label htmlFor="hero-config-name">Configuration Name</Label>
                                <Input
                                    id="hero-config-name"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    required
                                />
                                <InputError message={errors.name} />
                            </div>
                            <div className="flex items-center gap-3 pt-6">
                                <Checkbox
                                    id="hero-is-active"
                                    checked={data.is_active}
                                    onCheckedChange={(checked) => setData('is_active', Boolean(checked))}
                                />
                                <Label htmlFor="hero-is-active" className="cursor-pointer">
                                    Publish as active homepage hero configuration
                                </Label>
                            </div>
                        </CardContent>
                    </Card>

                    {/* 1. Brand & Navigation */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Brand &amp; Navigation</CardTitle>
                            <CardDescription>Top bar logo, brand descriptor, navigation links, and primary CTA button</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="grid gap-2">
                                    <Label htmlFor="brand_name">Brand Name</Label>
                                    <Input
                                        id="brand_name"
                                        value={data.brand_name}
                                        onChange={(e) => setData('brand_name', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.brand_name} />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="brand_descriptor">Brand Descriptor</Label>
                                    <Input
                                        id="brand_descriptor"
                                        value={data.brand_descriptor}
                                        onChange={(e) => setData('brand_descriptor', e.target.value)}
                                        placeholder="Michael de Leon"
                                    />
                                    <InputError message={errors.brand_descriptor} />
                                </div>
                            </div>

                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="grid gap-2">
                                    <Label htmlFor="brand_logo">Brand Logo Path / URL</Label>
                                    <Input
                                        id="brand_logo"
                                        value={data.brand_logo}
                                        onChange={(e) => setData('brand_logo', e.target.value)}
                                        placeholder="/images/hero/mdl-logo.png"
                                    />
                                    <InputError message={errors.brand_logo} />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="brand_logo_file">Upload New Brand Logo (PNG/SVG/WebP)</Label>
                                    <Input
                                        id="brand_logo_file"
                                        type="file"
                                        accept=".png,.jpg,.jpeg,.webp,.svg"
                                        onChange={(e) => setData('brand_logo_file', e.target.files?.[0] ?? null)}
                                    />
                                    <InputError message={errors.brand_logo_file} />
                                </div>
                            </div>

                            <Separator />

                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <Label>Navigation Links</Label>
                                        <p className="text-xs text-muted-foreground">Anchor targets (e.g. #work) smooth-scroll to sections on the homepage.</p>
                                    </div>
                                    <Button type="button" variant="outline" size="sm" onClick={addNavLink}>
                                        <Plus className="mr-1 size-3.5" aria-hidden="true" />
                                        Add Link
                                    </Button>
                                </div>

                                <div className="space-y-2.5">
                                    {data.navigation_links.map((link, index) => (
                                        <div key={index} className="flex flex-wrap items-center gap-2 sm:flex-nowrap">
                                            <Input
                                                aria-label={`Navigation link ${index + 1} label`}
                                                value={link.label}
                                                onChange={(e) => updateNavLink(index, 'label', e.target.value)}
                                                placeholder="Label (e.g. WORK)"
                                                className="sm:w-48"
                                                required
                                            />
                                            <Input
                                                aria-label={`Navigation link ${index + 1} destination`}
                                                value={link.href}
                                                onChange={(e) => updateNavLink(index, 'href', e.target.value)}
                                                placeholder="#work or /work"
                                                className="flex-1"
                                                required
                                            />
                                            <div className="flex items-center gap-1">
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() => moveNavLink(index, -1)}
                                                    disabled={index === 0}
                                                    aria-label={`Move ${link.label} up`}
                                                >
                                                    <ArrowUp className="size-4" aria-hidden="true" />
                                                </Button>
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() => moveNavLink(index, 1)}
                                                    disabled={index === data.navigation_links.length - 1}
                                                    aria-label={`Move ${link.label} down`}
                                                >
                                                    <ArrowDown className="size-4" aria-hidden="true" />
                                                </Button>
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() => removeNavLink(index)}
                                                    disabled={data.navigation_links.length <= 1}
                                                    aria-label={`Remove ${link.label}`}
                                                >
                                                    <Trash2 className="size-4 text-destructive" aria-hidden="true" />
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <InputError message={fieldError('navigation_links')} />
                            </div>

                            <Separator />

                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="grid gap-2">
                                    <Label htmlFor="cta_label">CTA Button Label</Label>
                                    <Input
                                        id="cta_label"
                                        value={data.cta_label}
                                        onChange={(e) => setData('cta_label', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.cta_label} />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="cta_destination">CTA Destination</Label>
                                    <Input
                                        id="cta_destination"
                                        value={data.cta_destination}
                                        onChange={(e) => setData('cta_destination', e.target.value)}
                                        placeholder="#contact or mailto:..."
                                        required
                                    />
                                    <InputError message={errors.cta_destination} />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* 2. Hero Typography & Copy */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Hero Typography &amp; Copy</CardTitle>
                            <CardDescription>Layered display headings, professional designation, and intro description</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-5">
                            <div className="grid gap-2">
                                <Label htmlFor="eyebrow">Hero Eyebrow / Status (Optional)</Label>
                                <Input
                                    id="eyebrow"
                                    value={data.eyebrow}
                                    onChange={(e) => setData('eyebrow', e.target.value)}
                                    placeholder="Leave blank to match reference design, or e.g. AVAILABLE FOR SELECT PROJECTS"
                                />
                                <InputError message={errors.eyebrow} />
                            </div>

                            <div className="grid gap-4 md:grid-cols-3">
                                <div className="grid gap-2">
                                    <Label htmlFor="first_heading">First Heading (Display)</Label>
                                    <Input
                                        id="first_heading"
                                        value={data.first_heading}
                                        onChange={(e) => setData('first_heading', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.first_heading} />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="script_heading">Script Heading</Label>
                                    <Input
                                        id="script_heading"
                                        value={data.script_heading}
                                        onChange={(e) => setData('script_heading', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.script_heading} />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="main_heading">Main Heading</Label>
                                    <Input
                                        id="main_heading"
                                        value={data.main_heading}
                                        onChange={(e) => setData('main_heading', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.main_heading} />
                                </div>
                            </div>

                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="grid gap-2">
                                    <Label htmlFor="first_heading_image">First Heading Graphic Asset (Optional)</Label>
                                    <Input
                                        id="first_heading_image"
                                        value={data.first_heading_image}
                                        onChange={(e) => setData('first_heading_image', e.target.value)}
                                        placeholder="/images/hero/michael-heading.png (clear for live CSS gradient font)"
                                    />
                                    <p className="text-xs text-muted-foreground">
                                        Used when First Heading matches &ldquo;MICHAEL&rdquo; (or when a custom heading graphic is uploaded). Clear to render dynamic condensed text.
                                    </p>
                                    <InputError message={errors.first_heading_image} />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="first_heading_file">Upload Custom Heading Graphic</Label>
                                    <Input
                                        id="first_heading_file"
                                        type="file"
                                        accept=".png,.webp,.svg"
                                        onChange={(e) => setData('first_heading_file', e.target.files?.[0] ?? null)}
                                    />
                                    <InputError message={errors.first_heading_file} />
                                </div>
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="designation">Professional Designation</Label>
                                <Input
                                    id="designation"
                                    value={data.designation}
                                    onChange={(e) => setData('designation', e.target.value)}
                                    required
                                />
                                <InputError message={errors.designation} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="description">Hero Description</Label>
                                <textarea
                                    id="description"
                                    rows={3}
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                    required
                                    className="border-input bg-background ring-offset-background placeholder:text-muted-foreground focus-visible:ring-ring flex min-h-[84px] w-full rounded-md border px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-hidden"
                                />
                                <InputError message={errors.description} />
                            </div>
                        </CardContent>
                    </Card>

                    {/* 3. Portrait & Statistics */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Professional Portrait &amp; Statistics</CardTitle>
                            <CardDescription>Right-column cutout portrait and editable career metrics</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-4">
                                    <div className="grid gap-2">
                                        <Label htmlFor="portrait_image">Portrait Image Path / URL</Label>
                                        <Input
                                            id="portrait_image"
                                            value={data.portrait_image}
                                            onChange={(e) => setData('portrait_image', e.target.value)}
                                        />
                                        <InputError message={errors.portrait_image} />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="portrait_file">Upload New Portrait (Transparent PNG/WebP Preferred)</Label>
                                        <Input
                                            id="portrait_file"
                                            type="file"
                                            accept=".png,.jpg,.jpeg,.webp"
                                            onChange={(e) => setData('portrait_file', e.target.files?.[0] ?? null)}
                                        />
                                        <InputError message={errors.portrait_file} />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="portrait_alt">Portrait Alt Text</Label>
                                        <Input
                                            id="portrait_alt"
                                            value={data.portrait_alt}
                                            onChange={(e) => setData('portrait_alt', e.target.value)}
                                            required
                                        />
                                        <InputError message={errors.portrait_alt} />
                                    </div>
                                </div>
                                <div className="flex flex-col items-center justify-center rounded-xl border bg-neutral-950 p-4">
                                    {data.portrait_image ? (
                                        <img
                                            src={data.portrait_image}
                                            alt={data.portrait_alt}
                                            className="max-h-56 w-auto object-contain"
                                        />
                                    ) : (
                                        <p className="text-xs text-neutral-400">No portrait configured</p>
                                    )}
                                </div>
                            </div>

                            <Separator />

                            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="experience_value">Experience Number</Label>
                                    <Input
                                        id="experience_value"
                                        value={data.experience_value}
                                        onChange={(e) => setData('experience_value', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.experience_value} />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="experience_label">Experience Label</Label>
                                    <Input
                                        id="experience_label"
                                        value={data.experience_label}
                                        onChange={(e) => setData('experience_label', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.experience_label} />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="projects_value">Projects Number</Label>
                                    <Input
                                        id="projects_value"
                                        value={data.projects_value}
                                        onChange={(e) => setData('projects_value', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.projects_value} />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="projects_label">Projects Label</Label>
                                    <Input
                                        id="projects_label"
                                        value={data.projects_label}
                                        onChange={(e) => setData('projects_label', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.projects_label} />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* 4. Background Effects Configuration */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Background Effects Configuration</CardTitle>
                            <CardDescription>Toggle abstract neon-lime layers, dot matrices, corner accents, and glow intensity</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="grid gap-2">
                                    <Label htmlFor="bg_image">Background Artwork Path / URL</Label>
                                    <Input
                                        id="bg_image"
                                        value={data.background_config.background_image}
                                        onChange={(e) =>
                                            setData('background_config', {
                                                ...data.background_config,
                                                background_image: e.target.value,
                                            })
                                        }
                                    />
                                    <InputError message={fieldError('background_config.background_image')} />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="background_file">Upload Custom Background Artwork</Label>
                                    <Input
                                        id="background_file"
                                        type="file"
                                        accept=".png,.jpg,.jpeg,.webp"
                                        onChange={(e) => setData('background_file', e.target.files?.[0] ?? null)}
                                    />
                                    <InputError message={errors.background_file} />
                                </div>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                {(
                                    [
                                        ['show_waves', 'Neon Wave Lines'],
                                        ['show_glow', 'Ambient Lime Glow'],
                                        ['show_dots', 'Lime Dot Matrix'],
                                        ['show_corner_accents', 'Angular Corner Accents'],
                                    ] as const
                                ).map(([key, label]) => (
                                    <div key={key} className="flex items-center gap-2.5 rounded-lg border p-3">
                                        <Checkbox
                                            id={`bg-${key}`}
                                            checked={data.background_config[key]}
                                            onCheckedChange={(checked) =>
                                                setData('background_config', {
                                                    ...data.background_config,
                                                    [key]: Boolean(checked),
                                                })
                                            }
                                        />
                                        <Label htmlFor={`bg-${key}`} className="cursor-pointer text-sm">
                                            {label}
                                        </Label>
                                    </div>
                                ))}
                            </div>

                            <div className="grid gap-6 md:grid-cols-2">
                                <div className="grid gap-2">
                                    <div className="flex justify-between text-sm">
                                        <Label htmlFor="glow_intensity">Ambient Glow Intensity</Label>
                                        <span className="text-muted-foreground">{data.background_config.glow_intensity}%</span>
                                    </div>
                                    <input
                                        id="glow_intensity"
                                        type="range"
                                        min={0}
                                        max={100}
                                        value={data.background_config.glow_intensity}
                                        onChange={(e) =>
                                            setData('background_config', {
                                                ...data.background_config,
                                                glow_intensity: Number(e.target.value),
                                            })
                                        }
                                        className="accent-lime-500"
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <div className="flex justify-between text-sm">
                                        <Label htmlFor="overlay_opacity">Dark Contrast Vignette</Label>
                                        <span className="text-muted-foreground">{data.background_config.overlay_opacity}%</span>
                                    </div>
                                    <input
                                        id="overlay_opacity"
                                        type="range"
                                        min={0}
                                        max={90}
                                        value={data.background_config.overlay_opacity}
                                        onChange={(e) =>
                                            setData('background_config', {
                                                ...data.background_config,
                                                overlay_opacity: Number(e.target.value),
                                            })
                                        }
                                        className="accent-lime-500"
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex items-center gap-4">
                        <Button type="submit" size="lg" disabled={processing}>
                            {selectedId !== null ? 'Save Hero Settings' : 'Create Hero Configuration'}
                        </Button>
                        <Transition
                            show={recentlySuccessful}
                            enter="transition ease-in-out"
                            enterFrom="opacity-0"
                            leave="transition ease-in-out"
                            leaveTo="opacity-0"
                        >
                            <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">Saved to MySQL</p>
                        </Transition>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
