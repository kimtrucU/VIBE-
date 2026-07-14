<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    /**
     * GET /shop — Product catalogue with search, filter, sort
     */
    public function index(Request $request)
    {
        $query = Product::active()->with('category');

        // Search
        if ($search = $request->input('q')) {
            $query->search($search);
        }

        // Category filter
        if ($cat = $request->input('cat')) {
            $query->inCategory($cat);
        }

        // Sort
        match ($request->input('sort')) {
            'price-asc'  => $query->orderBy('price'),
            'price-desc' => $query->orderByDesc('price'),
            'newest'     => $query->orderByDesc('created_at'),
            'best'       => $query->orderByDesc('is_best_seller'),
            default      => $query->orderBy('id'),
        };

        $products   = $query->paginate(12)->withQueryString();
        $categories = Category::withCount('activeProducts')->orderBy('sort_order')->get();

        return view('shop.index', compact('products', 'categories'));
    }

    /**
     * GET /products/{slug} — Product detail page
     */
    public function show(string $slug)
    {
        $product = Product::active()
            ->with('category')
            ->where('slug', $slug)
            ->firstOrFail();

        $related = Product::active()
            ->where('category_id', $product->category_id)
            ->where('id', '!=', $product->id)
            ->take(4)
            ->get();

        return view('shop.show', compact('product', 'related'));
    }
}
