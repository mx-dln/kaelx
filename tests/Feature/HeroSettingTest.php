<?php

namespace Tests\Feature;

use App\Models\HeroSetting;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class HeroSettingTest extends TestCase
{
    use RefreshDatabase;

    public function test_homepage_uses_sensible_defaults_when_no_hero_settings_exist(): void
    {
        $this->assertDatabaseCount('hero_settings', 0);

        $response = $this->get('/');

        $response->assertOk()->assertInertia(fn (Assert $page) => $page
            ->component('welcome')
            ->where('hero.brand_name', 'MDL')
            ->where('hero.first_heading', 'MICHAEL')
            ->where('hero.script_heading', 'Ideas to')
            ->where('hero.main_heading', 'REALITY')
            ->where('hero.experience_value', '5+')
            ->where('hero.projects_value', '30+')
            ->has('hero.navigation_links', 4)
        );
    }

    public function test_homepage_renders_active_hero_configuration_from_database(): void
    {
        HeroSetting::query()->create(array_merge(
            collect(HeroSetting::defaultAttributes())->except('id')->all(),
            [
                'name' => 'Inactive Variant',
                'is_active' => false,
                'experience_value' => '3+',
            ],
        ));

        HeroSetting::query()->create(array_merge(
            collect(HeroSetting::defaultAttributes())->except('id')->all(),
            [
                'name' => 'Active Custom Hero',
                'is_active' => true,
                'eyebrow' => 'OPEN FOR COLLABORATION',
                'experience_value' => '8+',
                'projects_value' => '45+',
            ],
        ));

        $this->get('/')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('welcome')
                ->where('hero.name', 'Active Custom Hero')
                ->where('hero.eyebrow', 'OPEN FOR COLLABORATION')
                ->where('hero.experience_value', '8+')
                ->where('hero.projects_value', '45+')
            );
    }

    public function test_guests_cannot_access_hero_admin_routes(): void
    {
        $this->get('/admin/hero')->assertRedirect('/login');
        $this->post('/admin/hero', [])->assertRedirect('/login');
    }

    public function test_authenticated_admin_can_create_update_activate_and_delete_hero_settings(): void
    {
        Storage::fake('public');
        $admin = User::factory()->create();

        $basePayload = [
            'name' => 'Primary Portfolio Hero',
            'is_active' => true,
            'brand_logo' => '/images/hero/mdl-logo.png',
            'brand_name' => 'MDL',
            'brand_descriptor' => 'Michael de Leon',
            'navigation_links' => [
                ['label' => 'HOME', 'href' => '#home'],
                ['label' => 'WORK', 'href' => '#work'],
                ['label' => 'CONTACT', 'href' => '#contact'],
            ],
            'cta_label' => "LET'S TALK",
            'cta_destination' => '#contact',
            'eyebrow' => 'AVAILABLE Q1',
            'first_heading' => 'MICHAEL',
            'first_heading_image' => '/images/hero/michael-heading.png',
            'script_heading' => 'Ideas to',
            'main_heading' => 'REALITY',
            'designation' => 'Developer · Designer · System Builder',
            'description' => 'Custom dynamic description managed through CMS.',
            'portrait_image' => '/images/hero/michael-portrait.png',
            'portrait_alt' => 'Michael de Leon Portrait',
            'experience_value' => '7+',
            'experience_label' => 'Years Experience',
            'projects_value' => '40+',
            'projects_label' => 'Projects Delivered',
            'background_config' => [
                'background_image' => '/images/hero/hero-bg.png',
                'show_waves' => true,
                'show_glow' => true,
                'show_dots' => false,
                'show_corner_accents' => true,
                'glow_intensity' => 75,
                'overlay_opacity' => 20,
            ],
        ];

        // Create first hero configuration
        $this->actingAs($admin)
            ->post(route('admin.hero.store'), $basePayload)
            ->assertRedirect(route('admin.hero.index'));

        $first = HeroSetting::query()->firstOrFail();
        $this->assertTrue($first->is_active);
        $this->assertSame('7+', $first->experience_value);

        // Update with portrait upload
        $portraitUpload = UploadedFile::fake()->image('portrait.png', 400, 600);
        $updatePayload = array_merge($basePayload, [
            'experience_value' => '9+',
            'portrait_file' => $portraitUpload,
        ]);

        $this->actingAs($admin)
            ->post(route('admin.hero.update', $first), $updatePayload)
            ->assertRedirect(route('admin.hero.index'));

        $first->refresh();
        $this->assertSame('9+', $first->experience_value);
        $this->assertStringStartsWith('/storage/hero/portrait-', (string) $first->portrait_image);

        // Create second inactive configuration, then activate it
        $secondPayload = array_merge($basePayload, [
            'name' => 'Alternate Hero',
            'is_active' => false,
            'projects_value' => '60+',
        ]);

        $this->actingAs($admin)
            ->post(route('admin.hero.store'), $secondPayload)
            ->assertRedirect(route('admin.hero.index'));

        $second = HeroSetting::query()->where('name', 'Alternate Hero')->firstOrFail();
        $this->assertFalse($second->is_active);

        $this->actingAs($admin)
            ->post(route('admin.hero.activate', $second))
            ->assertRedirect(route('admin.hero.index'));

        $this->assertFalse($first->fresh()->is_active);
        $this->assertTrue($second->fresh()->is_active);

        // Delete active second configuration -> first becomes active automatically
        $this->actingAs($admin)
            ->delete(route('admin.hero.destroy', $second))
            ->assertRedirect(route('admin.hero.index'));

        $this->assertDatabaseMissing('hero_settings', ['id' => $second->id]);
        $this->assertTrue($first->fresh()->is_active);
    }
}
