<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;

class HomeController extends Controller
{
    public function index()
    {
        $featured   = Product::active()->featured()->with('category')->take(6)->get();
        $newArrivals = Product::active()->newArrivals()->with('category')->latest()->take(6)->get();
        $bestSellers = Product::active()->bestSellers()->with('category')->take(8)->get();
        $categories  = Category::withCount(['activeProducts'])->orderBy('sort_order')->get();

        return view('home', compact('featured', 'newArrivals', 'bestSellers', 'categories'));
    }
}
