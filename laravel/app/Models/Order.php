<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Order extends Model
{
    protected $fillable = [
        'order_number', 'customer_name', 'customer_email', 'customer_phone',
        'shipping_address', 'city', 'district',
        'subtotal', 'shipping_fee', 'total_amount',
        'payment_method', 'payment_status', 'status', 'notes',
        'confirmed_at', 'shipped_at', 'delivered_at',
    ];

    protected $casts = [
        'confirmed_at'  => 'datetime',
        'shipped_at'    => 'datetime',
        'delivered_at'  => 'datetime',
        'subtotal'      => 'decimal:0',
        'shipping_fee'  => 'decimal:0',
        'total_amount'  => 'decimal:0',
    ];

    public function items(): HasMany
    {
        return $this->hasMany(OrderItem::class);
    }

    public function getStatusLabelAttribute(): string
    {
        return match($this->status) {
            'pending'    => 'Chờ xác nhận',
            'confirmed'  => 'Đã xác nhận',
            'processing' => 'Đang xử lý',
            'shipped'    => 'Đang giao hàng',
            'delivered'  => 'Đã giao hàng',
            'cancelled'  => 'Đã huỷ',
            default      => 'Không xác định',
        };
    }

    public function getPaymentMethodLabelAttribute(): string
    {
        return match($this->payment_method) {
            'cod'           => 'Thanh toán khi nhận hàng (COD)',
            'bank_transfer' => 'Chuyển khoản ngân hàng',
            'momo'          => 'Ví điện tử MoMo',
            default         => $this->payment_method,
        };
    }

    /** Generate a unique order number e.g. VIBE-20240714 */
    public static function generateOrderNumber(): string
    {
        do {
            $number = 'VIBE-' . strtoupper(substr(md5(uniqid()), 0, 8));
        } while (self::where('order_number', $number)->exists());

        return $number;
    }
}
