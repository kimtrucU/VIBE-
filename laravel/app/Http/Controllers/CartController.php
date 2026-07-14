<?php

namespace App\Http\Controllers;

use App\Models\CartItem;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Session;

class CartController extends Controller
{
    private function sessionId(): string
    {
        return Session::getId();
    }

    private function cartItems()
    {
        return CartItem::where('session_id', $this->sessionId())
            ->with('product')
            ->get();
    }

    /**
     * GET /cart — View cart
     */
    public function index()
    {
        $items    = $this->cartItems();
        $subtotal = $items->sum('subtotal');
        $shipping = $subtotal >= 500000 ? 0 : 30000;
        $total    = $subtotal + $shipping;

        return view('cart.index', compact('items', 'subtotal', 'shipping', 'total'));
    }

    /**
     * POST /cart/add — Add item to cart
     */
    public function add(Request $request)
    {
        $request->validate([
            'product_id' => 'required|exists:products,id',
            'size'       => 'required|string|max:10',
            'quantity'   => 'integer|min:1|max:10',
        ]);

        $product  = Product::active()->findOrFail($request->product_id);
        $quantity = $request->input('quantity', 1);

        $item = CartItem::firstOrNew([
            'session_id' => $this->sessionId(),
            'product_id' => $product->id,
            'size'       => $request->size,
        ]);

        $item->quantity = min(($item->quantity ?? 0) + $quantity, 10);
        $item->save();

        $count = CartItem::where('session_id', $this->sessionId())->sum('quantity');

        if ($request->expectsJson()) {
            return response()->json([
                'success'    => true,
                'message'    => "{$product->name} đã thêm vào giỏ hàng",
                'cart_count' => $count,
            ]);
        }

        return back()->with('success', "{$product->name} đã thêm vào giỏ hàng!");
    }

    /**
     * PATCH /cart/update — Update item quantity
     */
    public function update(Request $request)
    {
        $request->validate([
            'cart_item_id' => 'required|exists:cart_items,id',
            'quantity'     => 'required|integer|min:0|max:10',
        ]);

        $item = CartItem::where('id', $request->cart_item_id)
            ->where('session_id', $this->sessionId())
            ->firstOrFail();

        if ($request->quantity <= 0) {
            $item->delete();
        } else {
            $item->update(['quantity' => $request->quantity]);
        }

        if ($request->expectsJson()) {
            $items    = $this->cartItems();
            $subtotal = $items->sum('subtotal');
            $shipping = $subtotal >= 500000 ? 0 : 30000;
            return response()->json([
                'success'  => true,
                'subtotal' => $subtotal,
                'shipping' => $shipping,
                'total'    => $subtotal + $shipping,
            ]);
        }

        return back();
    }

    /**
     * DELETE /cart/remove — Remove item from cart
     */
    public function remove(Request $request)
    {
        $request->validate(['cart_item_id' => 'required|exists:cart_items,id']);

        CartItem::where('id', $request->cart_item_id)
            ->where('session_id', $this->sessionId())
            ->delete();

        if ($request->expectsJson()) {
            return response()->json(['success' => true, 'message' => 'Đã xoá sản phẩm']);
        }

        return back()->with('success', 'Đã xoá sản phẩm khỏi giỏ hàng.');
    }

    /**
     * DELETE /cart/clear — Clear all items
     */
    public function clear()
    {
        CartItem::where('session_id', $this->sessionId())->delete();
        return back()->with('success', 'Đã xoá toàn bộ giỏ hàng.');
    }

    /**
     * GET /cart/count — Return cart item count (AJAX)
     */
    public function count()
    {
        $count = CartItem::where('session_id', $this->sessionId())->sum('quantity');
        return response()->json(['count' => $count]);
    }
}
