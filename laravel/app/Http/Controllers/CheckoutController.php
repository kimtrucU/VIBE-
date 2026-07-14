<?php

namespace App\Http\Controllers;

use App\Models\CartItem;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Session;

class CheckoutController extends Controller
{
    private function sessionId(): string
    {
        return Session::getId();
    }

    /**
     * GET /checkout — Show checkout form
     */
    public function index()
    {
        $items = CartItem::where('session_id', $this->sessionId())
            ->with('product')
            ->get();

        if ($items->isEmpty()) {
            return redirect()->route('cart.index')
                ->with('error', 'Giỏ hàng của bạn đang trống.');
        }

        $subtotal = $items->sum('subtotal');
        $shipping = $subtotal >= 500000 ? 0 : 30000;
        $total    = $subtotal + $shipping;

        return view('checkout.index', compact('items', 'subtotal', 'shipping', 'total'));
    }

    /**
     * POST /checkout/store — Place the order
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'customer_name'    => 'required|string|max:255',
            'customer_email'   => 'required|email|max:255',
            'customer_phone'   => 'required|string|max:20',
            'shipping_address' => 'required|string',
            'city'             => 'required|string|max:100',
            'district'         => 'required|string|max:100',
            'payment_method'   => 'required|in:cod,bank_transfer,momo',
            'notes'            => 'nullable|string|max:500',
        ]);

        $cartItems = CartItem::where('session_id', $this->sessionId())
            ->with('product')
            ->get();

        if ($cartItems->isEmpty()) {
            return redirect()->route('cart.index')
                ->with('error', 'Giỏ hàng của bạn đang trống.');
        }

        $subtotal = $cartItems->sum('subtotal');
        $shipping = $subtotal >= 500000 ? 0 : 30000;
        $total    = $subtotal + $shipping;

        DB::transaction(function () use ($validated, $cartItems, $subtotal, $shipping, $total) {
            // Create order
            $order = Order::create([
                'order_number'     => Order::generateOrderNumber(),
                'customer_name'    => $validated['customer_name'],
                'customer_email'   => $validated['customer_email'],
                'customer_phone'   => $validated['customer_phone'],
                'shipping_address' => $validated['shipping_address'],
                'city'             => $validated['city'],
                'district'         => $validated['district'],
                'subtotal'         => $subtotal,
                'shipping_fee'     => $shipping,
                'total_amount'     => $total,
                'payment_method'   => $validated['payment_method'],
                'notes'            => $validated['notes'] ?? null,
                'status'           => 'pending',
            ]);

            // Create order items (snapshot prices)
            foreach ($cartItems as $item) {
                OrderItem::create([
                    'order_id'     => $order->id,
                    'product_id'   => $item->product_id,
                    'product_name' => $item->product->name,
                    'size'         => $item->size,
                    'quantity'     => $item->quantity,
                    'unit_price'   => $item->product->price,
                    'subtotal'     => $item->subtotal,
                ]);

                // Decrement stock
                Product::where('id', $item->product_id)
                    ->decrement('stock', $item->quantity);
            }

            // Clear cart for this session
            CartItem::where('session_id', $this->sessionId())->delete();

            // Store order number in session for confirmation page
            Session::put('last_order_number', $order->order_number);
            Session::put('last_order_id', $order->id);
        });

        return redirect()->route('checkout.confirmation');
    }

    /**
     * GET /checkout/confirmation — Order success page
     */
    public function confirmation()
    {
        $orderNumber = Session::get('last_order_number');
        $orderId     = Session::get('last_order_id');

        if (!$orderNumber) {
            return redirect()->route('home');
        }

        $order = Order::with('items.product')->find($orderId);

        // Clear session keys (one-time display)
        Session::forget(['last_order_number', 'last_order_id']);

        return view('checkout.confirmation', compact('order', 'orderNumber'));
    }
}
