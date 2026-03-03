"use client";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import dynamic from "next/dynamic";

// PaymentComponent কে client-side only load করি, SSR mismatch এড়াতে
const PaymentComponent = dynamic(
  () => import("@/app/components/PaymentComponent"),
  { ssr: false }
);

export default function CartDrawer() {
  const {
    isCartOpen,
    closeCart,
    cart,
    totalPrice,
    increaseQty,
    decreaseQty,
    removeFromCart,
  } = useCart();

  const [paymentMethod, setPaymentMethod] = useState<string>("cod"); // default COD
  const [checkoutOpen, setCheckoutOpen] = useState(false); // PaymentComponent modal state

  const paymentOptions = [
    { key: "cod", label: "Cash on Delivery" },
    { key: "bkash", label: "Bkash" },
    { key: "nagad", label: "Nagad" },
    { key: "rocket", label: "Rocket" },
    { key: "card", label: "Credit/Debit Card" },
  ];

  if (!isCartOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 z-40"
        onClick={closeCart}
      ></div>

      {/* Cart Modal */}
      <div className="fixed inset-0 z-50 flex justify-center items-center">
        <div className="relative bg-white dark:bg-gray-800 w-full max-w-md max-h-[90vh] p-6 rounded-xl shadow-xl overflow-y-auto">
          {/* Close Button */}
          <button
            onClick={closeCart}
            className="absolute top-3 right-3 text-gray-600 dark:text-gray-200 text-xl font-bold hover:text-red-500"
          >
            ✕
          </button>

          <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-gray-100">
            Your Cart
          </h2>

          {/* Empty Cart */}
          {cart.length === 0 ? (
            <p className="text-gray-500 text-center py-20">Your cart is empty</p>
          ) : (
            <>
              {/* Cart Items */}
              <div className="flex flex-col gap-4">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-3 border rounded-lg hover:shadow-md transition"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-contain rounded"
                      />
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-gray-500">
                          ${item.price} x {item.quantity}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => decreaseQty(item.id)}
                            disabled={item.quantity <= 1}
                            className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
                          >
                            -
                          </button>
                          <span className="px-2 font-medium">{item.quantity}</span>
                          <button
                            onClick={() => increaseQty(item.id)}
                            className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      <span className="font-semibold">${item.price * item.quantity}</span>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 text-xs hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Total & Payment Options */}
              <div className="mt-6 border-t pt-4 flex flex-col gap-4">
                <div className="flex justify-between font-bold text-lg">
                  <span>Total:</span>
                  <span>${totalPrice}</span>
                </div>

                {/* Payment Method Selection */}
                <div className="flex flex-col gap-3">
                  <p className="font-medium text-gray-800 dark:text-gray-200">
                    Select Payment Method:
                  </p>
                  <div className="flex flex-col gap-2">
                    {paymentOptions.map((option) => (
                      <div
                        key={option.key}
                        onClick={() => setPaymentMethod(option.key)}
                        className={`cursor-pointer flex items-center gap-2 p-3 border rounded-lg transition
                          ${
                            paymentMethod === option.key
                              ? "bg-yellow-500 text-white border-yellow-500"
                              : "bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 hover:bg-yellow-100 dark:hover:bg-yellow-600"
                          }`}
                      >
                        <input
                          type="radio"
                          name="payment"
                          value={option.key}
                          checked={paymentMethod === option.key}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                          className="accent-yellow-500"
                        />
                        {option.label}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Checkout Button */}
                <button
                  onClick={() => setCheckoutOpen(true)}
                  className="w-full bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-lg font-semibold transition"
                >
                  Checkout
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* PaymentComponent modal */}
      {checkoutOpen && (
        <PaymentComponent
          cartItems={cart}
          total={totalPrice}
          paymentMethod={paymentMethod}
          onClose={() => setCheckoutOpen(false)}
        />
      )}
    </>
  );
}