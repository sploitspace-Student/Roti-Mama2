<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Post;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class OpenOrderController extends Controller
{
    public function create(Request $request): Response
    {
        $products = Post::query()->with('category')->where('is_available', true)->latest()->get()->map(fn (Post $post): array => [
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
                : null,
        ]);

        return Inertia::render('open-order', [
            'products' => $products,
            'status' => $request->session()->get('status'),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'customer_name' => ['required', 'string', 'max:255'],
            'phone' => ['required', 'string', 'max:30'],
            'email' => ['nullable', 'email', 'max:255'],
            'pickup_date' => ['required', 'date', 'after_or_equal:today'],
            'oven_batch' => ['required', 'in:morning,midday,afternoon'],
            'delivery_method' => ['required', 'in:pickup,delivery'],
            'address' => ['required_if:delivery_method,delivery', 'nullable', 'string'],
            'notes' => ['nullable', 'string', 'max:1000'],
            'items' => ['required', 'array', 'min:1'],
            'items.*.product_id' => ['required', 'integer', 'distinct', Rule::exists('posts', 'id')->where('is_available', true)],
            'items.*.quantity' => ['required', 'integer', 'min:1', 'max:100'],
        ]);

        $products = Post::query()
            ->whereIn('id', collect($validated['items'])->pluck('product_id'))
            ->where('is_available', true)
            ->get()
            ->keyBy('id');

        $orderItems = collect($validated['items'])->map(function (array $item) use ($products): array {
            $product = $products->get($item['product_id']);

            if (! $product instanceof Post) {
                throw ValidationException::withMessages([
                    'items' => 'Salah satu produk yang dipilih sudah tidak tersedia.',
                ]);
            }

            return [
                'product_id' => $product->id,
                'name' => $product->name,
                'price' => $product->price,
                'quantity' => $item['quantity'],
            ];
        });

        $subtotal = $orderItems->sum(
            fn (array $item): int => $item['price'] * $item['quantity'],
        );

        $shippingFee = $validated['delivery_method'] === 'delivery' ? 12000 : 0;

        $order = DB::transaction(function () use ($request, $validated, $orderItems, $subtotal, $shippingFee): Order {
            $order = Order::query()->create([
                'user_id' => $request->user()?->id,
                'order_code' => 'RM-'.now()->format('Ymd').'-'.strtoupper(Str::random(4)),
                'customer_name' => $validated['customer_name'],
                'phone' => $validated['phone'],
                'email' => $validated['email'] ?? null,
                'pickup_date' => $validated['pickup_date'],
                'oven_batch' => $validated['oven_batch'],
                'delivery_method' => $validated['delivery_method'],
                'address' => $validated['delivery_method'] === 'delivery' ? $validated['address'] : null,
                'notes' => $validated['notes'] ?? null,
                'status' => 'pending',
                'total_price' => $subtotal + $shippingFee,
            ]);

            $order->items()->createMany($orderItems->all());

            return $order;
        });

        return back()->with('status', "Pesanan {$order->order_code} berhasil diterima! Koki Roti Mama akan segera memprosesnya.");
    }
}
