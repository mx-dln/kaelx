<?php

namespace Database\Seeders;

use App\Models\HeroSetting;
use Illuminate\Database\Seeder;

class HeroSettingSeeder extends Seeder
{
    public function run(): void
    {
        if (HeroSetting::query()->exists()) {
            return;
        }

        $defaults = HeroSetting::defaultAttributes();
        unset($defaults['id']);

        HeroSetting::query()->create($defaults);
    }
}
