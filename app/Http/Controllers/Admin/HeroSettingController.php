<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\HeroSettingRequest;
use App\Models\HeroSetting;
use App\Services\HeroImageOptimizer;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class HeroSettingController extends Controller
{
    public function __construct(
        private readonly HeroImageOptimizer $imageOptimizer,
    ) {}

    public function index(): Response
    {
        $items = HeroSetting::query()
            ->orderByDesc('is_active')
            ->orderByDesc('updated_at')
            ->get()
            ->map(fn (HeroSetting $setting) => $setting->toFrontendArray())
            ->values();

        return Inertia::render('admin/hero/index', [
            'heroSettings' => $items,
            'activeHero' => HeroSetting::activeOrDefault(),
            'defaults' => HeroSetting::defaultAttributes(),
        ]);
    }

    public function store(HeroSettingRequest $request): RedirectResponse
    {
        $payload = $this->extractPayload($request);

        DB::transaction(function () use ($payload): void {
            if ($payload['is_active']) {
                HeroSetting::query()->update(['is_active' => false]);
            } elseif (HeroSetting::query()->where('is_active', true)->doesntExist()) {
                $payload['is_active'] = true;
            }

            HeroSetting::query()->create($payload);
        });

        return to_route('admin.hero.index')->with('status', 'hero-created');
    }

    public function update(HeroSettingRequest $request, HeroSetting $heroSetting): RedirectResponse
    {
        $payload = $this->extractPayload($request, $heroSetting);

        DB::transaction(function () use ($heroSetting, $payload): void {
            if ($payload['is_active']) {
                HeroSetting::query()
                    ->whereKeyNot($heroSetting->id)
                    ->update(['is_active' => false]);
            }

            $heroSetting->update($payload);

            if (HeroSetting::query()->where('is_active', true)->doesntExist()) {
                $heroSetting->update(['is_active' => true]);
            }
        });

        return to_route('admin.hero.index')->with('status', 'hero-updated');
    }

    public function activate(HeroSetting $heroSetting): RedirectResponse
    {
        DB::transaction(function () use ($heroSetting): void {
            HeroSetting::query()
                ->whereKeyNot($heroSetting->id)
                ->update(['is_active' => false]);

            $heroSetting->update(['is_active' => true]);
        });

        return to_route('admin.hero.index')->with('status', 'hero-activated');
    }

    public function destroy(HeroSetting $heroSetting): RedirectResponse
    {
        DB::transaction(function () use ($heroSetting): void {
            $wasActive = $heroSetting->is_active;
            $heroSetting->delete();

            if ($wasActive) {
                $fallback = HeroSetting::query()->latest('updated_at')->first();
                $fallback?->update(['is_active' => true]);
            }
        });

        return to_route('admin.hero.index')->with('status', 'hero-deleted');
    }

    /**
     * @return array<string, mixed>
     */
    private function extractPayload(HeroSettingRequest $request, ?HeroSetting $existing = null): array
    {
        $validated = $request->validated();
        $defaults = HeroSetting::defaultAttributes();

        $brandLogo = $validated['brand_logo'] ?? $existing?->brand_logo ?? $defaults['brand_logo'];
        if ($request->hasFile('brand_logo_file')) {
            $brandLogo = $this->imageOptimizer->store($request->file('brand_logo_file'), 'brand-logo', 900);
        }

        $firstHeadingImage = array_key_exists('first_heading_image', $validated)
            ? $validated['first_heading_image']
            : ($existing?->first_heading_image ?? $defaults['first_heading_image']);
        if ($request->hasFile('first_heading_file')) {
            $firstHeadingImage = $this->imageOptimizer->store($request->file('first_heading_file'), 'heading', 1200);
        }

        $portraitImage = $validated['portrait_image'] ?? $existing?->portrait_image ?? $defaults['portrait_image'];
        if ($request->hasFile('portrait_file')) {
            $portraitImage = $this->imageOptimizer->store($request->file('portrait_file'), 'portrait', 1600);
        }

        $backgroundConfig = array_merge(
            $defaults['background_config'],
            $existing?->background_config ?? [],
            $validated['background_config'] ?? [],
        );

        if ($request->hasFile('background_file')) {
            $backgroundConfig['background_image'] = $this->imageOptimizer->store(
                $request->file('background_file'),
                'background',
                2000,
            );
        }

        return [
            'name' => $validated['name'],
            'is_active' => (bool) ($validated['is_active'] ?? ($existing?->is_active ?? true)),
            'brand_logo' => $brandLogo,
            'brand_name' => $validated['brand_name'],
            'brand_descriptor' => $validated['brand_descriptor'] ?? null,
            'navigation_links' => array_values($validated['navigation_links']),
            'cta_label' => $validated['cta_label'],
            'cta_destination' => $validated['cta_destination'],
            'eyebrow' => $validated['eyebrow'] ?? null,
            'first_heading' => $validated['first_heading'],
            'first_heading_image' => $firstHeadingImage ?: null,
            'script_heading' => $validated['script_heading'],
            'main_heading' => $validated['main_heading'],
            'designation' => $validated['designation'],
            'description' => $validated['description'],
            'portrait_image' => $portraitImage,
            'portrait_alt' => $validated['portrait_alt'],
            'experience_value' => $validated['experience_value'],
            'experience_label' => $validated['experience_label'],
            'projects_value' => $validated['projects_value'],
            'projects_label' => $validated['projects_label'],
            'background_config' => $backgroundConfig,
        ];
    }
}
