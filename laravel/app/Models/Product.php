<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Product extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'category_id', 'name', 'slug', 'description', 'care_instructions',
        'price', 'original_price', 'images', 'sizes', 'stock',
        'is_featured', 'is_new_arrival', 'is_best_seller', 'is_active',
    ];

    protected $casts = [
        'images'          => 'array',
        'sizes'           => 'array',
        'price'           => 'decimal:0',
        'original_price'  => 'decimal:0',
        'is_featured'     => 'boolean',
        'is_new_arrival'  => 'boolean',
        'is_best_seller'  => 'boolean',
        'is_active'       => 'boolean',
    ];

    // ---- Relationships ----

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    public function orderItems(): HasMany
    {
        return $this->hasMany(OrderItem::class);
    }

    // ---- Accessors ----

    public function getDiscountPercentAttribute(): ?int
    {
        if (!$this->original_price || $this->original_price <= 0) {
            return null;
        }
        return (int) round((1 - $this->price / $this->original_price) * 100);
    }

    public function getPrimaryImageAttribute(): string
    {
        $images = $this->images ?? [];
        return !empty($images) ? $images[0] : asset('images/placeholder.jpg');
    }

    public function getFormattedPriceAttribute(): string
    {
        return number_format($this->price, 0, ',', '.') . '₫';
    }

    // ---- Scopes ----

    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    public function scopeFeatured($query)
    {
        return $query->where('is_featured', true);
    }

    public function scopeNewArrivals($query)
    {
        return $query->where('is_new_arrival', true);
    }

    public function scopeBestSellers($query)
    {
        return $query->where('is_best_seller', true);
    }

    public function scopeSearch($query, string $term)
    {
        return $query->where(function ($q) use ($term) {
            $q->where('name', 'like', "%{$term}%")
              ->orWhere('description', 'like', "%{$term}%");
        });
    }

    public function scopeInCategory($query, string $slug)
    {
        return $query->whereHas('category', fn($q) => $q->where('slug', $slug));
    }
}
