<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class HeroSettingRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    protected function prepareForValidation(): void
    {
        if (is_string($this->input('navigation_links'))) {
            $decoded = json_decode($this->input('navigation_links'), true);
            if (is_array($decoded)) {
                $this->merge(['navigation_links' => $decoded]);
            }
        }

        if (is_string($this->input('background_config'))) {
            $decoded = json_decode($this->input('background_config'), true);
            if (is_array($decoded)) {
                $this->merge(['background_config' => $decoded]);
            }
        }
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:120'],
            'is_active' => ['sometimes', 'boolean'],

            // Brand & Navigation
            'brand_logo' => ['nullable', 'string', 'max:500'],
            'brand_logo_file' => ['nullable', 'file', 'mimes:png,jpg,jpeg,webp,svg', 'max:5120'],
            'brand_name' => ['required', 'string', 'max:80'],
            'brand_descriptor' => ['nullable', 'string', 'max:120'],
            'navigation_links' => ['required', 'array', 'min:1', 'max:10'],
            'navigation_links.*.label' => ['required', 'string', 'max:40'],
            'navigation_links.*.href' => ['required', 'string', 'max:255'],
            'cta_label' => ['required', 'string', 'max:60'],
            'cta_destination' => ['required', 'string', 'max:255'],

            // Hero Typography & Copy
            'eyebrow' => ['nullable', 'string', 'max:120'],
            'first_heading' => ['required', 'string', 'max:80'],
            'first_heading_image' => ['nullable', 'string', 'max:500'],
            'first_heading_file' => ['nullable', 'file', 'mimes:png,jpg,jpeg,webp,svg', 'max:5120'],
            'script_heading' => ['required', 'string', 'max:80'],
            'main_heading' => ['required', 'string', 'max:80'],
            'designation' => ['required', 'string', 'max:160'],
            'description' => ['required', 'string', 'max:600'],

            // Portrait
            'portrait_image' => ['nullable', 'string', 'max:500'],
            'portrait_file' => ['nullable', 'file', 'mimes:png,jpg,jpeg,webp', 'max:8192'],
            'portrait_alt' => ['required', 'string', 'max:180'],

            // Statistics
            'experience_value' => ['required', 'string', 'max:30'],
            'experience_label' => ['required', 'string', 'max:60'],
            'projects_value' => ['required', 'string', 'max:30'],
            'projects_label' => ['required', 'string', 'max:60'],

            // Background Effects Configuration
            'background_config' => ['required', 'array'],
            'background_config.background_image' => ['nullable', 'string', 'max:500'],
            'background_config.show_waves' => ['required', 'boolean'],
            'background_config.show_glow' => ['required', 'boolean'],
            'background_config.show_dots' => ['required', 'boolean'],
            'background_config.show_corner_accents' => ['required', 'boolean'],
            'background_config.glow_intensity' => ['required', 'integer', 'min:0', 'max:100'],
            'background_config.overlay_opacity' => ['required', 'integer', 'min:0', 'max:90'],
            'background_file' => ['nullable', 'file', 'mimes:png,jpg,jpeg,webp', 'max:8192'],
        ];
    }
}
