'use client';

import { useCart } from '@/context/CartContext';
import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@iconify/react';
import { useState } from 'react';

const CartModal = () => {
  const { isCartOpen, closeCart, cartItems, removeFromCart, updateQuantity, getCartTotal } = useCart();
  const [selectedVariants, setSelectedVariants] = useState<{ [key: string]: { size: string; color: string } }>({});
  const [voucherCode, setVoucherCode] = useState('');

  const handleApplyVoucher = () => {
    if (voucherCode.trim()) {
      console.log('Applying voucher:', voucherCode);
    }
  };

  if (!isCartOpen) return null;

  const subtotal = getCartTotal();
  const discount = subtotal * 0.32; // 32% discount
  const grandTotal = subtotal - discount;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50 transition-all flex items-center justify-center"
        onClick={closeCart}
      >
        <div
          className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl overflow-y-auto m-4 transform transition-all duration-300 scale-100"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-6">
            <div className="flex items-center justify-between mb-6 pb-4">
              <h2 className="text-xl font-semibold text-gray-900">Cart items:</h2>
              <button
                onClick={closeCart}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <Icon icon="hugeicons:cancel-01" className="w-6 h-6" />
              </button>
            </div>
            <div className="mb-6">
              <div className="space-y-6">
                {cartItems.map((item, index) => (
                  <div key={item.id} className="pb-6 border-b border-gray-200 last:border-0">
                    <div className="flex gap-4">
                      <div className="flex-shrink-0 w-24 h-24 bg-gray-50 rounded-lg overflow-hidden">
                        <Image
                          src={`/products/${['0d158cdebfb9dd7fda8d93e12a3b94a636feeb7f.png', '16e4e7ae0266dc471520e48cf3341ce86dd1f5b8.png', '289a540ae55b44b51ef20f9695e5f2cc5dc6f8eb.png'][index % 3]}`}
                          alt={item.name}
                          width={96}
                          height={96}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-1">
                              {item.name}
                            </h4>
                            <p className="text-xs text-gray-500">ID: {item.productId}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="text-gray-400 hover:text-red-500 transition-colors"
                            >
                              <Icon icon="hugeicons:pencil-edit-02" className="w-5 h-5" />
                            </button>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="text-gray-400 hover:text-red-500 transition-colors"
                            >
                              <Icon icon="hugeicons:delete-02" className="w-5 h-5" />
                            </button>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-base font-bold text-gray-900">
                            BDT {item.price}
                          </span>
                          <div className="flex items-center gap-1 border border-gray-300 rounded-full px-2 py-1">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="text-gray-600 hover:text-gray-900 transition-colors"
                            >
                              <Icon icon="hugeicons:minus-sign" className="w-4 h-4" />
                            </button>
                            <span className="text-sm font-medium px-2">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="text-gray-600 hover:text-gray-900 transition-colors"
                            >
                              <Icon icon="hugeicons:plus-sign" className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {cartItems.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">Your cart is empty</p>
              </div>
            )}
            {cartItems.length > 0 && (
              <div className="pt-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Order Summary</h3>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-semibold text-gray-900">BDT {subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Discount (-32%)</span>
                    <span className="font-semibold text-red-500">-BDT {discount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-base font-bold pt-3 border-t border-gray-200">
                    <span className="text-gray-900">Grand Total</span>
                    <span className="text-gray-900">BDT {grandTotal.toFixed(2)}</span>
                  </div>
                </div>
                <div className="mb-3">
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <input
                        type="text"
                        value={voucherCode}
                        onChange={(e) => setVoucherCode(e.target.value)}
                        placeholder="Enter voucher code"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent placeholder:text-gray-400"
                      />
                      <Icon
                        icon="hugeicons:discount-tag"
                        className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
                      />
                    </div>
                    <button
                      onClick={handleApplyVoucher}
                      className="px-6 py-3 bg-black text-white rounded-lg font-medium transition-colors text-sm"
                    >
                      Apply
                    </button>
                  </div>
                </div>
                <Link
                  href="/checkout"
                  className="block w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-semibold transition-colors text-center inline-flex items-center justify-center gap-2"
                  onClick={closeCart}
                >
                  Checkout (BDT {grandTotal.toFixed(2)})
                  <Icon icon="hugeicons:arrow-right-01" className="w-5 h-5" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default CartModal;
