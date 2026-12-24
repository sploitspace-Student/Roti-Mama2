<?php

namespace App\Http\Controllers;

use App\Models\Post;
use Illuminate\Http\Request;
use Inertia\Controller;
use Inertia\Inertia;
use Inertia\Response;

class BakeryController extends Controller
{
    public function welcome(): Response
    {
        return Inertia::render('welcome');
    }

    public function home(): Response
    {
        return Inertia::render('home', [
            'products' => $this->availableProducts(),
        ]);
    }

    public function menu(): Response
    {
        return Inertia::render('menu', [
            'products' => $this->availableProducts(),
        ]);
    }

    public function jadwal(): Response
    {
        return Inertia::render('jadwal');
    }

    private function availableProducts(): array
    {
        return Post::query()->with('category')->where('is_available', true)->latest()->get()->map(fn (Post $post): array => [
            'id' => $post->id,
            'name' => $post->name,
            'price' => $post->price,
            'category' => $post->category?->name ?? 'Roti Manis',
            'description' => $post->description,
            'weight' => $post->weight,
            'bakedAt' => $post->baked_at,
            'badge' => $post->badge,
            'image' => $post->image
                ? (str_starts_with($post->image, '/') || str_starts_with($post->image, 'http')
                    ? $post->image
                    : '/storage/'.$post->image)
                :null,
        ])->all();
    }
}
