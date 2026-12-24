<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Post;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class AdminProductController extends Controller
{
    public function index(Request $request): Response
    {
        $products = Post::query()
            ->with('category')
            ->latest()
            ->get()
            ->map(fn (Post $post): array =>[
                'id' => $post->id,
                'name' => $post->name,
                'price' => $post->price,
                'category' => $post->category?->name ?? 'Roti Manis',
                'description' => $post->description,
                'weight' => $post->weight,
                'baked_at' => $post->baked_at,
                'badge' => $post->badge,
                'image' => $post->image,
                'is_available' => $post->is_available,
            ]);
        
        return Inertia::render('admin/products', [
            'products' => $products,
            'status' => $request->session()->get('status'),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([   
            'name' => ['required', 'string', 'max:255'],
            'price' => ['required', 'integer', 'min:0'],
            'category' => ['required', 'string', 'exists:categories,name'],
            'description' => ['nullable', 'string', 'max:1000'],
            'weight' => ['nullable', 'string', 'max:50'],
            'baked_at' => ['nullable', 'string', 'max:50'],
            'badge' => ['nullable', 'string', 'max:50'],
            'image' => ['nullable', 'image', 'max:2048'],
            'is_available' => ['boolean'],
        ]);

        $category = Category::query()->where('name', $validated['category'])->firstOrFail();
        $imagePath = $request->hasFile('image')
            ? $request->file('image')->store('posts', 'public')
            : null;

        $post = Post::query()->create([
            'user_id' => $request->user()->id,
            'category_id' => $category->id,
            'name' => $validated['name'],
            'price' => $validated['price'],
            'weight' => $validated['weight'] ?? null,
            'baked_at' => $validated['baked_at'] ?? null,
            'badge' => $validated['badge'] ?? null,
            'description' => $validated['description'] ?? null,
            'is_available' => $validated['is_available'] ?? true,
            'image' => $imagePath,
        ]);

        return back()->with('status', "Menu{$post->name} Berhasil ditambah");
    }

    public function update(Request $request, Post $post): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'price' => ['required', 'integer', 'min:0'],
            'category' => ['required', 'string', 'exists:categories,name'],
            'description' => ['nullable', 'string', 'max:1000'],
            'weight' => ['nullable', 'string', 'max:50'],
            'baked_at' => ['nullable', 'string', 'max:50'],
            'badge' => ['nullable', 'string', 'max:50'],
            'image' => ['nullable', 'image', 'max:2048'],
            'is_available' => ['boolean'],
        ]);
        
        $category = Category::query()->where('name', $validated['category'])->firstOrFail();
        $imagePath = $post->image;
        
        if ($request->hasFile('image')) {
            if ($post->image && ! str_starts_with($post->image, '/image/')) {
                Storage::disk('public')->delete($post->image);
            }
            
            $imagePath = $request->file('image')->store('posts', 'public');
        }

        $post->update([
            'category_id' => $category->id,
            'name' => $validated['name'],
            'price' => $validated['price'],
            'weight' => $validated['weight'] ?? null,
            'baked_at' => $validated['baked_at'] ?? null,
            'badge' => $validated['badge'] ?? null,
            'description' => $validated['description'] ?? null,
            'is_available' => $validated['is_available'] ?? true,
            'image' => $imagePath,
        ]);
        
        return back()->with('status', "Menu {$post->name} berhasil diperbarui.");
    }

    public function destroy(Post $post): RedirectResponse
    {
        if ($post->image && ! str_starts_with($post->image, '/images/')) {
            Storage::disk('public')->delete($post->image);
        }

        $post->delete();

        return back()->with('status', 'Menu berhasil dihapus');
    }
}
