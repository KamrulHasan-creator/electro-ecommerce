"use client";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import dynamic from "next/dynamic";

const PaymentComponent = dynamic(
  () => import("@/app/components/PaymentComponent"),
  { ssr: false }
);

export default function CartDrawer() {
  const {
    isCartOpen,     // ✅ আবার নিয়ে আসলাম
    cart,
    totalPrice,
    increaseQty,
    decreaseQty,
    removeFromCart,
  } = useCart();

  const [paymentMethod, setPaymentMethod] = useState<string>("cod");
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  // ✅ IMPORTANT: Cart icon click না করলে কিছুই show করবে না
  if (!isCartOpen) return null;

  const paymentOptions = [
    { key: "cod", label: "Cash on Delivery" },
    { key: "bkash", label: "Bkash" },
    { key: "nagad", label: "Nagad" },
    { key: "rocket", label: "Rocket" },
    { key: "card", label: "Credit/Debit Card" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold mb-8">Shopping Cart</h2>

      {cart.length === 0 ? (
        <div className="text-center py-32 text-gray-500 text-xl">
          Your cart is empty
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* LEFT SIDE */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between bg-white dark:bg-gray-800 p-5 rounded-xl shadow hover:shadow-lg transition"
              >
                <div className="flex items-center gap-6">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 object-contain"
                  />

                  <div>
                    <h3 className="text-lg font-semibold">
                      {item.name}
                    </h3>

                    <p className="text-gray-500 text-sm mt-1">
                      ${item.price} each
                    </p>

                    <div className="flex items-center gap-3 mt-4">
                      <button
                        onClick={() => decreaseQty(item.id)}
                        disabled={item.quantity <= 1}
                        className="w-8 h-8 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
                      >
                        -
                      </button>

                      <span className="font-medium text-lg">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => increaseQty(item.id)}
                        className="w-8 h-8 bg-gray-200 rounded hover:bg-gray-300"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-3">
                  <span className="text-xl font-bold">
                    ${item.price * item.quantity}
                  </span>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 text-sm hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT SIDE */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg h-fit sticky top-24">
            <h3 className="text-xl font-bold mb-6">
              Order Summary
            </h3>

            <div className="flex justify-between mb-4">
              <span>Subtotal</span>
              <span>${totalPrice}</span>
            </div>

            <div className="flex justify-between mb-4">
              <span>Shipping</span>
              <span className="text-green-600">Free</span>
            </div>

            <div className="border-t pt-4 flex justify-between text-lg font-bold">
              <span>Total</span>
              <span>${totalPrice}</span>
            </div>

            {/* Payment */}
            <div className="mt-8">
              <p className="font-semibold mb-3">
                Payment Method
              </p>

              <div className="flex flex-col gap-2">
                {paymentOptions.map((option) => (
                  <label
                    key={option.key}
                    className={`flex items-center gap-2 p-3 border rounded-lg cursor-pointer transition
                      ${
                        paymentMethod === option.key
                          ? "bg-yellow-500 text-white border-yellow-500"
                          : "hover:bg-yellow-100"
                      }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={option.key}
                      checked={paymentMethod === option.key}
                      onChange={(e) =>
                        setPaymentMethod(e.target.value)
                      }
                      className="accent-yellow-500"
                    />
                    {option.label}
                  </label>
                ))}
              </div>
            </div>

            <button
              onClick={() => setCheckoutOpen(true)}
              className="w-full mt-8 bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-lg font-semibold transition"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}

      {checkoutOpen && (
        <PaymentComponent
          cartItems={cart}
          total={totalPrice}
          paymentMethod={paymentMethod}
          onClose={() => setCheckoutOpen(false)}
        />
      )}
    </div>
  );
}