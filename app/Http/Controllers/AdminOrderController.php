<?php

namespace App\Http\Controllers;

use App\Models\Order;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AdminOrderController extends Controller
{
    public function index(Request $request): Response
    {
        $orders = Order::query()->with('items')->latest()->get()->map(fn (Order $order): array => [
            'id' => $order->id,
            'order_code' => $order->order_code,
            'customer_name' => $order->customer_name,
            'phone' => $order->phone,
            'email' => $order->email,
            'pickup_date' => $order->pickup_date,
            'oven_batch' => $order->oven_batch,
            'delivery_method' => $order->delivery_method,
            'address' => $order->address,
            'notes' => $order->notes,
            'status' => $order->status,
            'total_price' => $order->total_price,
            'created_at' => $order->created_at?->diffForHumans(),
            'items' => $order->items,
        ]);

        return Inertia::render('admin/orders', [
            'orders' => $orders,
            'status' => $request->session()->get('status'),
        ]);
    }

    public function updateStatus(Request $request, Order $order): RedirectResponse
    {
        $validated = $request->validate([
            'status' => ['required', 'in:pending,confirmed,delivering,completed,cancelled'],
        ]);

        $order->update([
            'status' => $validated['status'],
        ]);

        return back()->with('status', "Status pesanan {$order->order_code} berhasil diperbarui");
    }
}
