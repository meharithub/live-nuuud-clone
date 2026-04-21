"use client";

import Link from "next/link";
import { Instagram, Facebook, Twitter, Youtube } from "lucide-react";
import { submitLead } from "@/app/actions/leads";
import { useState } from "react";

export default function Footer() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (formData: FormData) => {
    setIsSubmitting(true);
    formData.append("type", "NEWSLETTER");
    const result = await submitLead(formData);
    setIsSubmitting(false);
    if (result.success) {
      setIsSuccess(true);
    }
  };

  return (
    <footer className="bg-[#9bbcd1] bg-opacity-20 pt-16 pb-8 border-t border-black border-opacity-5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-1">
            <Link href="/" className="text-2xl font-bold tracking-[0.2em] mb-6 block">
              NUUD
            </Link>
            <div className="flex space-x-4">
              <Link href="#" className="hover:opacity-70 transition-opacity">
                <Youtube size={18} strokeWidth={1.5} />
              </Link>
              <Link href="#" className="hover:opacity-70 transition-opacity">
                <Instagram size={18} strokeWidth={1.5} />
              </Link>
              <Link href="#" className="hover:opacity-70 transition-opacity">
                <Facebook size={18} strokeWidth={1.5} />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider mb-6 text-black/60">Company</h4>
            <ul className="space-y-3 text-sm font-medium">
              <li><Link href="/pages/about" className="hover:underline">About Us</Link></li>
              <li><Link href="/pages/science" className="hover:underline">Science</Link></li>
              <li><Link href="/pages/reviews" className="hover:underline">Reviews</Link></li>
              <li><Link href="/pages/ambassador" className="hover:underline">Ambassador</Link></li>
              <li><Link href="/pages/how-to-install" className="hover:underline">How To Install</Link></li>
              <li><Link href="/pages/commitment" className="hover:underline">NUUD Commitment</Link></li>
              <li><Link href="/pages/contact" className="hover:underline">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider mb-6 text-black/60">Shop</h4>
            <ul className="space-y-3 text-sm font-medium">
              <li><Link href="/products/no1-filtered-showerhead" className="hover:underline">Filtered Showered</Link></li>
              <li><Link href="/products/replacement-filter" className="hover:underline">Replacement Filter</Link></li>
              <li><Link href="/pages/water-quality" className="hover:underline">Water Quality</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider mb-6 text-black/60">Legal</h4>
            <ul className="space-y-3 text-sm font-medium">
              <li><Link href="/pages/refund-policy" className="hover:underline">Refund Policy</Link></li>
              <li><Link href="/pages/subscriptions-policy" className="hover:underline">Subscriptions Policy</Link></li>
              <li><Link href="/pages/terms" className="hover:underline">Terms Of Services</Link></li>
              <li><Link href="/pages/privacy-policy" className="hover:underline">Privacy Policy</Link></li>
              <li><Link href="/pages/warranty" className="hover:underline">Warranty Information</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-1">
            <h4 className="text-xs font-bold uppercase tracking-wider mb-6 text-black/60">Subscribe To Newsletter</h4>
            {isSuccess ? (
              <p className="text-sm font-medium text-black/60">Thanks for subscribing!</p>
            ) : (
              <form action={handleSubmit} className="flex flex-col space-y-3">
                <input
                  name="email"
                  type="email"
                  placeholder="Enter Email"
                  className="bg-white rounded-full px-6 py-3 text-sm outline-none focus:ring-1 focus:ring-[#9bbcd1] transition-all"
                  required
                />
                <button 
                  disabled={isSubmitting}
                  className="bg-[#9bbcd1] text-white rounded-full px-6 py-3 text-xs font-bold uppercase tracking-wider hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                  {isSubmitting ? "Submitting..." : "Subscribe Newsletter"}
                </button>
              </form>
            )}
          </div>
        </div>
        
        <div className="pt-8 border-t border-black border-opacity-5 flex flex-col md:flex-row justify-between items-center text-[10px] font-semibold uppercase tracking-widest text-black text-opacity-40">
          <p>© 2025, NUUD</p>
        </div>
      </div>
    </footer>
  );
}

