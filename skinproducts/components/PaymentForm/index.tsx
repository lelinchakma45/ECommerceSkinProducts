'use client';

import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/navigation';

const PaymentForm = () => {
  const router = useRouter();
  const { getCartTotal } = useCart();

  const subtotal = getCartTotal();
  const discount = subtotal * 0.32;
  const deliveryCharge = 40;
  const payableAmount = subtotal - discount + deliveryCharge;

  const [formData, setFormData] = useState({
    cardNumber: '',
    cardHolder: '',
    expiryMonth: '',
    pin: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCancel = () => {
    router.push('/order-cancellation');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Payment submitted:', formData);
    // Simulate payment processing
    setTimeout(() => {
      router.push('/order-confirmation');
    }, 500);
  };

  return (
    <div className="bg-white rounded-2xl p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Payment Method</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-900 mb-2">
            Payable Amount
          </label>
          <div className="w-full px-4 py-3 border border-gray-300 rounded-md bg-gray-50 text-gray-700 font-semibold">
            BDT{payableAmount.toFixed(0)}
          </div>
        </div>
        <div>
          <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-900 mb-2">
            Card number
          </label>
          <input
            type="text"
            id="cardNumber"
            name="cardNumber"
            value={formData.cardNumber}
            onChange={handleChange}
            placeholder="Enter your card number"
            required
            maxLength={19}
            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          />
        </div>
        <div>
          <label htmlFor="cardHolder" className="block text-sm font-medium text-gray-900 mb-2">
            Card holder
          </label>
          <input
            type="text"
            id="cardHolder"
            name="cardHolder"
            value={formData.cardHolder}
            onChange={handleChange}
            placeholder="Enter card holder name"
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="expiryMonth" className="block text-sm font-medium text-gray-900 mb-2">
              Grand Month
            </label>
            <input
              type="text"
              id="expiryMonth"
              name="expiryMonth"
              value={formData.expiryMonth}
              onChange={handleChange}
              placeholder="MM/YY"
              required
              maxLength={5}
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
          </div>

          <div>
            <label htmlFor="pin" className="block text-sm font-medium text-gray-900 mb-2">
              Pin
            </label>
            <input
              type="password"
              id="pin"
              name="pin"
              value={formData.pin}
              onChange={handleChange}
              placeholder="****"
              required
              maxLength={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 pt-4">
          <button
            type="button"
            onClick={handleCancel}
            className="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-md font-medium transition-colors"
          >
            Cancel payment
          </button>
          <button
            type="submit"
            className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-md font-semibold transition-colors"
          >
            Confirm Payment
          </button>
        </div>
      </form>
    </div>
  );
};

export default PaymentForm;
