'use client';

import { useCart } from '@/context/CartContext';
import Link from 'next/link';

const CheckoutSummary = () => {
  const { getCartTotal } = useCart();

  const subtotal = getCartTotal();
  const discount = subtotal * 0.32;
  const deliveryCharge = 40;
  const grandTotal = subtotal - discount + deliveryCharge;

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm sticky top-24">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>
      <div className="space-y-4 mb-6">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Subtotal</span>
          <span className="font-semibold text-gray-900">BDT{subtotal}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Discount (-32%)</span>
          <span className="font-semibold text-red-500">-BDT{discount.toFixed(0)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Delivery Charge</span>
          <span className="font-semibold text-gray-900">BDT{deliveryCharge}</span>
        </div>
        <div className="border-t border-gray-200 pt-4">
          <div className="flex justify-between text-lg font-bold">
            <span className="text-gray-900">Grand Total</span>
            <span className="text-gray-900">BDT{grandTotal.toFixed(0)}</span>
          </div>
        </div>
      </div>
      <Link
        href="/payment"
        className="block w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-md font-semibold transition-colors text-center"
      >
        Buy BDT{grandTotal.toFixed(0)}
      </Link>
    </div>
  );
};

export default CheckoutSummary;
