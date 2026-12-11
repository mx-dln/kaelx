<?php

use App\Http\Controllers\Admin\HeroSettingController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\HomeController;
use App\Models\HeroSetting;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', HomeController::class)->name('home');
Route::post('/contact', [ContactController::class, 'store'])
    ->middleware('throttle:10,1')
    ->name('contact.store');

Route::middleware(['auth'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard', [
            'activeHero' => HeroSetting::activeOrDefault(),
            'heroCount' => HeroSetting::query()->count(),
        ]);
    })->name('dashboard');

    Route::prefix('admin/hero')->name('admin.hero.')->group(function () {
        Route::get('/', [HeroSettingController::class, 'index'])->name('index');
        Route::post('/', [HeroSettingController::class, 'store'])->name('store');
        Route::match(['put', 'patch', 'post'], '/{heroSetting}', [HeroSettingController::class, 'update'])->name('update');
        Route::post('/{heroSetting}/activate', [HeroSettingController::class, 'activate'])->name('activate');
        Route::delete('/{heroSetting}', [HeroSettingController::class, 'destroy'])->name('destroy');
    });
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
