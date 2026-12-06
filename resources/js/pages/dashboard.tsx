import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type HeroSettingData } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { ArrowUpRight, Sparkles } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

interface DashboardProps {
    activeHero?: HeroSettingData;
    heroCount?: number;
}

export default function Dashboard({ activeHero, heroCount = 0 }: DashboardProps) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-6 rounded-xl p-4 md:p-6">
                <div className="grid gap-4 md:grid-cols-3">
                    <Card className="md:col-span-2">
                        <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0">
                            <div className="space-y-1">
                                <CardTitle className="flex items-center gap-2 text-lg">
                                    <Sparkles className="size-5 text-lime-500" aria-hidden="true" />
                                    Homepage Hero CMS
                                </CardTitle>
                                <CardDescription>
                                    Manage branding, navigation links, layered hero headings, portrait image, statistics, and neon-lime background effects.
                                </CardDescription>
                            </div>
                            <Badge variant="secondary">{heroCount} Saved</Badge>
                        </CardHeader>
                        <CardContent className="flex flex-wrap items-center justify-between gap-4">
                            <div className="space-y-1 text-sm">
                                <p className="font-medium">
                                    Active configuration: <span className="text-muted-foreground">{activeHero?.name ?? 'Default MDL Hero'}</span>
                                </p>
                                <p className="text-muted-foreground">
                                    Stats: <strong className="text-foreground">{activeHero?.experience_value ?? '5+'}</strong> {activeHero?.experience_label ?? 'Years Experience'} ·{' '}
                                    <strong className="text-foreground">{activeHero?.projects_value ?? '30+'}</strong> {activeHero?.projects_label ?? 'Projects Delivered'}
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                                <Button asChild>
                                    <Link href={route('admin.hero.index')}>Manage Hero Settings</Link>
                                </Button>
                                <Button variant="outline" asChild>
                                    <a href={route('home')} target="_blank" rel="noreferrer">
                                        Preview Homepage
                                        <ArrowUpRight className="ml-1 size-4" aria-hidden="true" />
                                    </a>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Active Headlines</CardTitle>
                            <CardDescription>Current live hero typography stack</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-1 text-sm">
                            <p className="font-semibold tracking-wide">{activeHero?.first_heading ?? 'MICHAEL'}</p>
                            <p className="italic text-muted-foreground">{activeHero?.script_heading ?? 'Ideas to'}</p>
                            <p className="font-semibold">{activeHero?.main_heading ?? 'REALITY'}</p>
                            <p className="pt-1 text-xs text-muted-foreground">{activeHero?.designation}</p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
