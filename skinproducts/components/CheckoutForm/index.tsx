'use client';

import { useState } from 'react';

const CheckoutForm = () => {
  const [formData, setFormData] = useState({
    fromCountry: 'E-shipping',
    fromZipCode: '',
    toZipCode: '',
    phoneNumber: '',
    fullAddress: '',
    apartment: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Checkout form submitted:', formData);
  };

  return (
    <div className="bg-white rounded-lg p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Checkout</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Shipping Information</h2>
          <p className="text-sm text-gray-600 mb-6">
            Enter the city and postal/zip code where your package is coming from and going to and choose
          </p>
          <div className="mb-4">
            <label htmlFor="fromCountry" className="block text-sm font-medium text-gray-900 mb-2">From Country <span className="text-red-500">*</span></label>
            <select
              id="fromCountry"
              name="fromCountry"
              value={formData.fromCountry}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent appearance-none bg-white"
            >
              <option value="E-shipping">E-shipping</option>
              <option value="USA">USA</option>
              <option value="UK">UK</option>
              <option value="Canada">Canada</option>
            </select>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label htmlFor="fromZipCode" className="block text-sm font-medium text-gray-900 mb-2">From Zip Code <span className="text-red-500">*</span></label>
              <input
                type="text"
                id="fromZipCode"
                name="fromZipCode"
                value={formData.fromZipCode}
                onChange={handleChange}
                placeholder="Enter zip code"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>
            <div>
              <label htmlFor="toZipCode" className="block text-sm font-medium text-gray-900 mb-2">To Zip Code <span className="text-red-500">*</span></label>
              <input
                type="text"
                id="toZipCode"
                name="toZipCode"
                value={formData.toZipCode}
                onChange={handleChange}
                placeholder="Enter zip code"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>
          </div>
          <div className="mb-4">
            <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-900 mb-2">Phone Number <span className="text-red-500">*</span></label>
            <input
              type="tel"
              id="phoneNumber"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              placeholder="Enter phone number"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
          </div>
          <div className="mb-4">
            <label htmlFor="fullAddress" className="block text-sm font-medium text-gray-900 mb-2">Full Address <span className="text-red-500">*</span></label>
            <textarea
              id="fullAddress"
              name="fullAddress"
              value={formData.fullAddress}
              onChange={handleChange}
              placeholder="Enter full address"
              required
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
            />
          </div>
          <div className="mb-4">
            <label htmlFor="apartment" className="block text-sm font-medium text-gray-900 mb-2">Apartment</label>
            <input
              type="text"
              id="apartment"
              name="apartment"
              value={formData.apartment}
              onChange={handleChange}
              placeholder="Enter apartment number (optional)"
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
          </div>
        </div>
        <div className="border-t border-gray-200 pt-6">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <svg className="w-5 h-5 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Estimated Time: <strong>10-20 Minutes</strong></span>
          </div>
        </div>
      </form>
    </div>
  );
};

export default CheckoutForm;
