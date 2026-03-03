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
  total: number;
  paymentMethod: string;
  onClose: () => void;
};

const VAT_RATE = 0.15; // 15% VAT
const DELIVERY_CHARGE = 5; // $5 fixed delivery

const PaymentComponent: FC<PaymentProps> = ({
  cartItems,
  total,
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

  // ===== Currency Format =====
  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);

  // ===== Real Time Calculation =====
  const subtotal = useMemo(
    () =>
      cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  );

  const vatAmount = subtotal * VAT_RATE;
  const grandTotal = subtotal + vatAmount + DELIVERY_CHARGE;

  const handleInput = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setCodForm({ ...codForm, [e.target.name]: e.target.value });
  };

  // ===== PROFESSIONAL PDF INVOICE =====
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

    doc.setTextColor(0, 0, 0);
    doc.setFontSize(12);
    doc.text(`Invoice: ${invoiceNumber}`, 14, 40);
    doc.text(`Date: ${date}`, 150, 40);

    // Customer
    doc.text("Bill To:", 14, 55);
    doc.text(`Name: ${codForm.name}`, 14, 63);
    doc.text(`Phone: ${codForm.phone}`, 14, 70);
    doc.text(`Email: ${codForm.email}`, 14, 77);
    doc.text(`Address: ${codForm.address}`, 14, 84);

    // Table Header
    doc.setFillColor(240, 240, 240);
    doc.rect(14, 95, 182, 10, "F");

    doc.text("Item", 16, 102);
    doc.text("Qty", 120, 102);
    doc.text("Price", 140, 102);
    doc.text("Total", 170, 102);

    let y = 112;

    cartItems.forEach((item) => {
      doc.text(item.name, 16, y);
      doc.text(`${item.quantity}`, 122, y);
      doc.text(formatCurrency(item.price), 142, y);
      doc.text(formatCurrency(item.price * item.quantity), 172, y);
      y += 10;
    });

    doc.line(14, y, 196, y);
    y += 10;

    doc.text(`Subtotal: ${formatCurrency(subtotal)}`, 140, y);
    y += 8;
    doc.text(`VAT (15%): ${formatCurrency(vatAmount)}`, 140, y);
    y += 8;
    doc.text(`Delivery: ${formatCurrency(DELIVERY_CHARGE)}`, 140, y);
    y += 10;

    doc.setFontSize(14);
    doc.text(`Grand Total: ${formatCurrency(grandTotal)}`, 140, y);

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
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl max-w-md w-full relative shadow-lg overflow-y-auto max-h-[90vh]">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-xl font-bold"
        >
          ✕
        </button>

        <h2 className="text-xl font-bold mb-4">Checkout</h2>

        {/* Cart Summary */}
        <div className="space-y-2 max-h-40 overflow-y-auto mb-4">
          {cartItems.map((item) => (
            <div key={item.id} className="flex justify-between">
              <span>
                {item.name} x {item.quantity}
              </span>
              <span>{formatCurrency(item.price * item.quantity)}</span>
            </div>
          ))}
        </div>

        {/* BILLING BREAKDOWN */}
        <div className="space-y-1 border-t pt-3 text-sm">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span>VAT (15%)</span>
            <span>{formatCurrency(vatAmount)}</span>
          </div>
          <div className="flex justify-between">
            <span>Delivery Charge</span>
            <span>{formatCurrency(DELIVERY_CHARGE)}</span>
          </div>
          <div className="flex justify-between font-bold text-lg border-t pt-2">
            <span>Grand Total</span>
            <span>{formatCurrency(grandTotal)}</span>
          </div>
        </div>

        {!orderConfirmed && paymentMethod === "cod" && (
          <form onSubmit={handleCODSubmit} className="mt-4 space-y-3">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              required
              onChange={handleInput}
              className="w-full border px-3 py-2 rounded"
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone"
              required
              onChange={handleInput}
              className="w-full border px-3 py-2 rounded"
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              required
              onChange={handleInput}
              className="w-full border px-3 py-2 rounded"
            />
            <textarea
              name="address"
              placeholder="Address"
              required
              onChange={handleInput}
              className="w-full border px-3 py-2 rounded"
            />
            <button
              type="submit"
              className="w-full bg-yellow-600 text-white py-2 rounded-lg"
            >
              Confirm Order
            </button>
          </form>
        )}

        {orderConfirmed && (
          <div className="text-center mt-4 text-green-600 font-bold">
            Order Confirmed! Invoice Downloaded.
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentComponent;