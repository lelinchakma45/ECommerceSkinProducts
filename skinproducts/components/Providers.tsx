'use client';

import { CartProvider } from '@/context/CartContext';
import CartModal from '@/components/CartModal';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      {children}
      <CartModal />
    </CartProvider>
  );
}
