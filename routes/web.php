<?php

use App\Http\Controllers\AdminOrderController;
use App\Http\Controllers\AdminProductController;
use App\Http\Controllers\BakeryController;
use App\Http\Controllers\OpenOrderController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', [BakeryController::class, 'welcome'])->name('welcome');
Route::get('/home', [BakeryController::class, 'home'])->name('home');
Route::get('/menu', [BakeryController::class, 'menu'])->name('menu');
Route::get('/jadwal', [BakeryController::class, 'jadwal'])->name('jadwal');

Route::get('/open-order', [OpenOrderController::class, 'create'])->name('open-order');
Route::post('/open-order', [OpenOrderController::class, 'store'])->name('open-order.store');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

Route::middleware(['auth', 'verified', 'admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/orders', [AdminOrderController::class, 'index'])->name('orders.index');
    Route::patch('/orders/{order}/status', [AdminOrderController::class, 'updateStatus'])->name('orders.update-status');

    Route::get('/products', [AdminProductController::class, 'index'])->name('products.index');
    Route::post('/products', [AdminProductController::class, 'store'])->name('products.store');
    Route::patch('/products/{post}', [AdminProductController::class, 'update'])->name('products.update');
    Route::delete('/products/{post}', [AdminProductController::class, 'destroy'])->name('products.destroy');
});

require __DIR__.'/settings.php';
