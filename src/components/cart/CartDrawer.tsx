"use client";

import { useCartStore } from "@/store/useCartStore";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, updateQuantity, removeItem } = useCartStore();

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black bg-opacity-30 z-[100] backdrop-blur-sm"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-[101] shadow-2xl flex flex-col"
          >
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <ShoppingBag size={20} />
                <h2 className="text-lg font-bold uppercase tracking-wider">Your Cart</h2>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="hover:opacity-70 transition-opacity"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <p className="text-gray-500 font-medium">Your cart is currently empty.</p>
                  <Link
                    href="/products/no1-filtered-showerhead"
                    onClick={() => setIsOpen(false)}
                    className="bg-[#9bbcd1] text-white px-8 py-3 rounded-full text-xs font-bold uppercase tracking-wider hover:opacity-90 transition-opacity"
                  >
                    Continue Shopping
                  </Link>
                </div>
              ) : (
                <div className="space-y-8">
                  {items.map((item) => (
                    <div key={item.id} className="flex space-x-4">
                      <div className="relative w-24 h-24 bg-gray-50 rounded-lg overflow-hidden flex-shrink-0">
                        {item.image && (
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-contain p-2"
                          />
                        )}
                      </div>
                      <div className="flex-1 flex flex-col justify-between py-1">
                        <div>
                          <div className="flex justify-between">
                            <h3 className="text-sm font-bold">{item.name}</h3>
                            <button
                              onClick={() => removeItem(item.id)}
                              className="text-gray-400 hover:text-black transition-colors"
                            >
                              <X size={16} />
                            </button>
                          </div>
                          {item.variant && (
                            <p className="text-xs text-gray-500 mt-1 uppercase tracking-wider font-medium">
                              Color: {item.variant}
                            </p>
                          )}
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center border border-gray-200 rounded-full px-3 py-1">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="hover:opacity-70 transition-opacity"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="mx-3 text-xs font-bold w-4 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="hover:opacity-70 transition-opacity"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          <p className="text-sm font-bold">
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 border-t border-gray-100 space-y-4">
                <div className="flex justify-between items-center text-sm font-bold uppercase tracking-wider">
                  <span>Subtotal:</span>
                  <span>${subtotal.toFixed(2)} USD</span>
                </div>
                <p className="text-[10px] text-gray-400 text-center font-medium uppercase tracking-widest">
                  Taxes and shipping calculated at checkout
                </p>
                <button className="w-full bg-[#9bbcd1] text-white py-4 rounded-full text-xs font-bold uppercase tracking-wider hover:opacity-90 transition-opacity">
                  Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

