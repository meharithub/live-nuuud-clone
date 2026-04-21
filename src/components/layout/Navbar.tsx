"use client";

import Link from "next/link";
import { ShoppingBag, User, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { useCartStore } from "@/store/useCartStore";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { toggleCart, items } = useCartStore();

  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Filtered Showerhead", href: "/products/no1-filtered-showerhead" },
    { name: "Replacement Filter", href: "/products/replacement-filter" },
    { name: "Water Quality", href: "/pages/water-quality" },
    { name: "How To Install", href: "/pages/how-to-install" },
    { name: "Ambassador Program", href: "/pages/ambassador" },
  ];

  return (
    <>
      <nav
        className={`fixed left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-white shadow-sm py-3 top-0" : "bg-transparent py-5 top-8 md:top-9"
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div className="hidden lg:flex items-center space-x-8 flex-1">
            {navLinks.slice(0, 3).map((link) => (
              <Link key={link.name} href={link.href} className="text-[10px] font-bold tracking-[0.15em] hover:opacity-70 transition-opacity uppercase">
                {link.name}
              </Link>
            ))}
          </div>

          <Link href="/" className="text-2xl font-bold tracking-[0.2em] lg:flex-1 text-center">
            NUUD
          </Link>

          <div className="flex items-center justify-end space-x-5 flex-1">
            <div className="hidden lg:flex items-center space-x-8 mr-8">
              {navLinks.slice(3).map((link) => (
                <Link key={link.name} href={link.href} className="text-[10px] font-bold tracking-[0.15em] hover:opacity-70 transition-opacity uppercase">
                  {link.name}
                </Link>
              ))}
            </div>
            <button className="hover:opacity-70 transition-opacity">
              <User size={20} strokeWidth={1.5} />
            </button>
            <button 
              onClick={toggleCart}
              className="hover:opacity-70 transition-opacity relative"
            >
              <ShoppingBag size={20} strokeWidth={1.5} />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#9bbcd1] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden hover:opacity-70 transition-opacity"
            >
              {isMobileMenuOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-white z-[40] pt-32 px-6 flex flex-col space-y-8"
          >
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-2xl font-serif border-b border-gray-100 pb-4"
              >
                {link.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

