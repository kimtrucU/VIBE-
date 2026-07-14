<?php

use App\Http\Controllers\HomeController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\CheckoutController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| VIBE × Whenever — Web Routes
|--------------------------------------------------------------------------
*/

// ---- Homepage ----
Route::get('/', [HomeController::class, 'index'])->name('home');

// ---- About page ----
Route::view('/about', 'about')->name('about');

// ---- Shop / Product Catalogue ----
Route::get('/shop', [ProductController::class, 'index'])->name('shop.index');
Route::get('/products/{slug}', [ProductController::class, 'show'])->name('products.show');

// ---- Cart (session-based, no auth required) ----
Route::prefix('cart')->name('cart.')->group(function () {
    Route::get('/',        [CartController::class, 'index'])->name('index');
    Route::post('/add',    [CartController::class, 'add'])->name('add');
    Route::patch('/update',[CartController::class, 'update'])->name('update');
    Route::delete('/remove',[CartController::class, 'remove'])->name('remove');
    Route::delete('/clear', [CartController::class, 'clear'])->name('clear');
    Route::get('/count',   [CartController::class, 'count'])->name('count');   // AJAX
});

// ---- Checkout ----
Route::prefix('checkout')->name('checkout.')->group(function () {
    Route::get('/',              [CheckoutController::class, 'index'])->name('index');
    Route::post('/store',        [CheckoutController::class, 'store'])->name('store');
    Route::get('/confirmation',  [CheckoutController::class, 'confirmation'])->name('confirmation');
});
