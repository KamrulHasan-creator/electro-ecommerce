"use client";

import { FC, useState, useMemo } from "react";
import jsPDF from "jspdf";

type CartItem = {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
};

type PaymentProps = {
  cartItems: CartItem[];
  total?: number;
  paymentMethod: string;
  onClose: () => void;
};

const VAT_RATE = 0.15;
const DELIVERY_CHARGE = 5;

const PaymentComponent: FC<PaymentProps> = ({
  cartItems,
  paymentMethod,
  onClose,
}) => {
  const [codForm, setCodForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
  });

  const [orderConfirmed, setOrderConfirmed] = useState(false);

  // ===== Real-time calculation =====
  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  );
  const vatAmount = subtotal * VAT_RATE;
  const grandTotal = subtotal + vatAmount + DELIVERY_CHARGE;

  const handleInput = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setCodForm({ ...codForm, [e.target.name]: e.target.value });
  };

  // ===== Professional PDF invoice =====
  const generatePDF = () => {
    const doc = new jsPDF();

    const invoiceNumber = `INV-${Math.floor(Math.random() * 100000)}`;
    const date = new Date().toLocaleDateString();

    // Header
    doc.setFillColor(34, 197, 94);
    doc.rect(0, 0, 210, 30, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(18);
    doc.text("Electro E-Commerce", 105, 15, { align: "center" });
    doc.setFontSize(10);
    doc.text("Professional Sales Invoice", 105, 23, { align: "center" });

    // Invoice info
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(12);
    doc.text(`Invoice: ${invoiceNumber}`, 14, 40);
    doc.text(`Date: ${date}`, 150, 40);

    // Customer info
    doc.text("Bill To:", 14, 55);
    doc.text(`Name: ${codForm.name}`, 14, 63);
    doc.text(`Phone: ${codForm.phone}`, 14, 70);
    doc.text(`Email: ${codForm.email}`, 14, 77);
    doc.text(`Address: ${codForm.address}`, 14, 84);

    // Table header
    doc.setFillColor(240, 240, 240);
    doc.rect(14, 95, 182, 10, "F");
    doc.text("Item", 16, 102);
    doc.text("Qty", 120, 102);
    doc.text("Price", 140, 102);
    doc.text("Total", 170, 102);

    // Table rows
    let y = 112;
    cartItems.forEach((item) => {
      doc.text(item.name, 16, y);
      doc.text(`${item.quantity}`, 122, y);
      doc.text(`$${item.price.toLocaleString()}`, 142, y);
      doc.text(`$${(item.price * item.quantity).toLocaleString()}`, 172, y);
      y += 10;
    });

    doc.line(14, y, 196, y);
    y += 10;
    doc.text(`Subtotal: $${subtotal.toLocaleString()}`, 140, y);
    y += 8;
    doc.text(`VAT (15%): $${vatAmount.toLocaleString()}`, 140, y);
    y += 8;
    doc.text(`Delivery: $${DELIVERY_CHARGE.toFixed(2)}`, 140, y);
    y += 10;
    doc.setFontSize(14);
    doc.text(`Grand Total: $${grandTotal.toLocaleString()}`, 140, y);

    // Footer
    doc.setFontSize(10);
    doc.text("Thank you for your purchase!", 105, 285, { align: "center" });

    doc.save(`Invoice_${invoiceNumber}.pdf`);
  };

  const handleCODSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderConfirmed(true);
    generatePDF();
  };

  return (
    <div className="fixed inset-0 bg-gray-50 dark:bg-gray-900 z-50 overflow-y-auto">
      <div className="max-w-5xl mx-auto py-12 px-4">
        <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">

          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Checkout</h2>
            <button onClick={onClose} className="text-red-500 font-semibold">
              Back to Cart
            </button>
          </div>

          {/* Cart summary */}
          <div className="space-y-2 mb-6">
            {cartItems.map((item) => (
              <div key={item.id} className="flex justify-between">
                <span>{item.name} x {item.quantity}</span>
                <span>${(item.price * item.quantity).toLocaleString()}</span>
              </div>
            ))}
          </div>

          {/* Billing */}
          <div className="space-y-2 border-t pt-4 mb-6">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>VAT (15%)</span>
              <span>${vatAmount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Charge</span>
              <span>${DELIVERY_CHARGE.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-bold text-xl border-t pt-2">
              <span>Grand Total</span>
              <span>${grandTotal.toLocaleString()}</span>
            </div>
          </div>

          {/* COD Form */}
          {!orderConfirmed && paymentMethod === "cod" && (
            <form onSubmit={handleCODSubmit} className="space-y-4">
              <input type="text" name="name" placeholder="Full Name" required onChange={handleInput} className="w-full border px-3 py-2 rounded"/>
              <input type="tel" name="phone" placeholder="Phone" required onChange={handleInput} className="w-full border px-3 py-2 rounded"/>
              <input type="email" name="email" placeholder="Email" required onChange={handleInput} className="w-full border px-3 py-2 rounded"/>
              <textarea name="address" placeholder="Address" required onChange={handleInput} className="w-full border px-3 py-2 rounded"/>
              <button type="submit" className="w-full bg-yellow-600 text-white py-3 rounded-lg">
                Confirm Order
              </button>
            </form>
          )}

          {orderConfirmed && (
            <div className="text-center mt-6 text-green-600 font-bold text-lg">
              ✅ Order Confirmed! Invoice Downloaded.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PaymentComponent;