<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Schema;
use Throwable;

class HeroSetting extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'is_active',
        'brand_logo',
        'brand_name',
        'brand_descriptor',
        'navigation_links',
        'cta_label',
        'cta_destination',
        'eyebrow',
        'first_heading',
        'first_heading_image',
        'script_heading',
        'main_heading',
        'designation',
        'description',
        'portrait_image',
        'portrait_alt',
        'experience_value',
        'experience_label',
        'projects_value',
        'projects_label',
        'background_config',
    ];

    protected function casts(): array
    {
        return [
            'is_active' => 'boolean',
            'navigation_links' => 'array',
            'background_config' => 'array',
        ];
    }

    /**
     * Sensible defaults reproducing the supplied MDL Figma hero design.
     *
     * @return array<string, mixed>
     */
    public static function defaultAttributes(): array
    {
        return [
            'id' => null,
            'name' => 'Default MDL Hero',
            'is_active' => true,
            'brand_logo' => '/images/hero/mdl-logo.png',
            'brand_name' => 'MDL',
            'brand_descriptor' => 'Michael de Leon',
            'navigation_links' => [
                ['label' => 'HOME', 'href' => '#home'],
                ['label' => 'WORK', 'href' => '#work'],
                ['label' => 'SERVICES', 'href' => '#services'],
                ['label' => 'ABOUT', 'href' => '#about'],
                ['label' => 'CONTACT', 'href' => '#contact'],
            ],
            'cta_label' => "LET'S WORK",
            'cta_destination' => '#contact',
            'eyebrow' => null,
            'first_heading' => 'MICHAEL',
            'first_heading_image' => '/images/hero/michael-heading.png',
            'script_heading' => 'Ideas to',
            'main_heading' => 'REALITY',
            'designation' => 'Developer · Designer · System Builder',
            'description' => 'I design, develop, and build digital solutions that turn ideas into real, scalable and impactful products.',
            'portrait_image' => '/images/hero/michael-portrait.png',
            'portrait_alt' => 'Michael de Leon — Developer, Designer, and System Builder',
            'experience_value' => '5+',
            'experience_label' => 'Years Experience',
            'projects_value' => '30+',
            'projects_label' => 'Projects Delivered',
            'background_config' => [
                'background_image' => '/images/hero/hero-bg.png',
                'show_waves' => true,
                'show_glow' => true,
                'show_dots' => true,
                'show_corner_accents' => true,
                'glow_intensity' => 65,
                'overlay_opacity' => 12,
            ],
        ];
    }

    /**
     * Retrieve the active hero configuration for Inertia, falling back to defaults.
     *
     * @return array<string, mixed>
     */
    public static function activeOrDefault(): array
    {
        $defaults = static::defaultAttributes();

        try {
            if (! Schema::hasTable('hero_settings')) {
                return $defaults;
            }

            $record = static::query()
                ->where('is_active', true)
                ->latest('updated_at')
                ->first()
                ?? static::query()->latest('updated_at')->first();

            if (! $record) {
                return $defaults;
            }

            return $record->toFrontendArray();
        } catch (Throwable) {
            return $defaults;
        }
    }

    /**
     * Format the model with merged defaults for frontend consumption.
     *
     * @return array<string, mixed>
     */
    public function toFrontendArray(): array
    {
        $defaults = static::defaultAttributes();

        $navLinks = is_array($this->navigation_links) && count($this->navigation_links) > 0
            ? array_values($this->navigation_links)
            : $defaults['navigation_links'];

        $bgConfig = array_merge(
            $defaults['background_config'],
            is_array($this->background_config) ? $this->background_config : [],
        );

        return [
            'id' => $this->id,
            'name' => $this->name ?: $defaults['name'],
            'is_active' => (bool) $this->is_active,
            'brand_logo' => $this->brand_logo ?: $defaults['brand_logo'],
            'brand_name' => $this->brand_name ?: $defaults['brand_name'],
            'brand_descriptor' => $this->brand_descriptor,
            'navigation_links' => $navLinks,
            'cta_label' => $this->cta_label ?: $defaults['cta_label'],
            'cta_destination' => $this->cta_destination ?: $defaults['cta_destination'],
            'eyebrow' => $this->eyebrow,
            'first_heading' => $this->first_heading ?: $defaults['first_heading'],
            'first_heading_image' => $this->first_heading_image,
            'script_heading' => $this->script_heading ?: $defaults['script_heading'],
            'main_heading' => $this->main_heading ?: $defaults['main_heading'],
            'designation' => $this->designation ?: $defaults['designation'],
            'description' => $this->description ?: $defaults['description'],
            'portrait_image' => $this->portrait_image ?: $defaults['portrait_image'],
            'portrait_alt' => $this->portrait_alt ?: $defaults['portrait_alt'],
            'experience_value' => $this->experience_value ?? $defaults['experience_value'],
            'experience_label' => $this->experience_label ?: $defaults['experience_label'],
            'projects_value' => $this->projects_value ?? $defaults['projects_value'],
            'projects_label' => $this->projects_label ?: $defaults['projects_label'],
            'background_config' => $bgConfig,
            'updated_at' => $this->updated_at?->toISOString(),
        ];
    }
}
