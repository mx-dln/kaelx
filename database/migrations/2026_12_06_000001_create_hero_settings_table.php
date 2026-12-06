<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('hero_settings', function (Blueprint $table) {
            $table->id();
            $table->string('name')->default('Default MDL Hero');
            $table->boolean('is_active')->default(true)->index();

            // Brand & Navigation
            $table->string('brand_logo')->nullable();
            $table->string('brand_name')->default('MDL');
            $table->string('brand_descriptor')->nullable()->default('Michael de Leon');
            $table->json('navigation_links')->nullable();
            $table->string('cta_label')->default("LET'S WORK");
            $table->string('cta_destination')->default('#contact');

            // Hero Typography & Copy
            $table->string('eyebrow')->nullable();
            $table->string('first_heading')->default('MICHAEL');
            $table->string('first_heading_image')->nullable();
            $table->string('script_heading')->default('Ideas to');
            $table->string('main_heading')->default('REALITY');
            $table->string('designation')->default('Developer · Designer · System Builder');
            $table->text('description');

            // Portrait
            $table->string('portrait_image')->nullable();
            $table->string('portrait_alt')->default('Michael de Leon — Developer, Designer, and System Builder');

            // Statistics
            $table->string('experience_value')->default('5+');
            $table->string('experience_label')->default('Years Experience');
            $table->string('projects_value')->default('30+');
            $table->string('projects_label')->default('Projects Delivered');

            // Background Effects Configuration
            $table->json('background_config')->nullable();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('hero_settings');
    }
};
