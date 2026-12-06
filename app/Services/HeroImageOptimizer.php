<?php

namespace App\Services;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class HeroImageOptimizer
{
    /**
     * Store and optimize an uploaded hero asset while preserving alpha transparency.
     */
    public function store(UploadedFile $file, string $prefix = 'asset', int $maxDimension = 1800): string
    {
        $extension = strtolower($file->getClientOriginalExtension() ?: 'png');

        if ($extension === 'svg' || ! extension_loaded('gd')) {
            $path = $file->storeAs(
                'hero',
                $prefix.'-'.Str::uuid().'.'.$extension,
                'public',
            );

            return '/storage/'.$path;
        }

        $rawBytes = @file_get_contents($file->getRealPath());
        $source = $rawBytes !== false ? @imagecreatefromstring($rawBytes) : false;

        if ($source === false) {
            $path = $file->storeAs(
                'hero',
                $prefix.'-'.Str::uuid().'.'.$extension,
                'public',
            );

            return '/storage/'.$path;
        }

        $srcWidth = imagesx($source);
        $srcHeight = imagesy($source);

        $targetWidth = $srcWidth;
        $targetHeight = $srcHeight;

        if ($srcWidth > $maxDimension || $srcHeight > $maxDimension) {
            $ratio = min($maxDimension / $srcWidth, $maxDimension / $srcHeight);
            $targetWidth = max(1, (int) round($srcWidth * $ratio));
            $targetHeight = max(1, (int) round($srcHeight * $ratio));
        }

        $canvas = imagecreatetruecolor($targetWidth, $targetHeight);
        imagealphablending($canvas, false);
        imagesavealpha($canvas, true);
        $transparent = imagecolorallocatealpha($canvas, 0, 0, 0, 127);
        imagefilledrectangle($canvas, 0, 0, $targetWidth, $targetHeight, $transparent);
        imagecopyresampled($canvas, $source, 0, 0, 0, 0, $targetWidth, $targetHeight, $srcWidth, $srcHeight);

        ob_start();
        if (function_exists('imagewebp')) {
            imagewebp($canvas, null, 88);
            $outExt = 'webp';
        } else {
            imagepng($canvas, null, 7);
            $outExt = 'png';
        }
        $encoded = ob_get_clean();

        imagedestroy($source);
        imagedestroy($canvas);

        if (! is_string($encoded) || $encoded === '') {
            $path = $file->storeAs(
                'hero',
                $prefix.'-'.Str::uuid().'.'.$extension,
                'public',
            );

            return '/storage/'.$path;
        }

        $relativePath = 'hero/'.$prefix.'-'.Str::uuid().'.'.$outExt;
        Storage::disk('public')->put($relativePath, $encoded);

        return '/storage/'.$relativePath;
    }
}
