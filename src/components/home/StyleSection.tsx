"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/store/useCartStore";

const variants = [
  {
    name: "Chrome",
    color: "#e5e7eb",
    image: "/images/Showerhead_Filtered/NO1_Filtered_Showerhead_Chrom.webp",
    price: 99,
    compareAtPrice: 178,
  },
  {
    name: "Black",
    color: "#1a1a1a",
    image: "/images/Showerhead_Filtered/NO1_Filtered_Showerhead_black.webp",
    price: 99,
    compareAtPrice: 178,
  },
  {
    name: "Brushed Nickel",
    color: "#a3a3a3",
    image: "/images/Showerhead_Filtered/No1_Filtered_Showerhead_BrushedNickel.webp",
    price: 99,
    compareAtPrice: 178,
  },
];

export default function StyleSection() {
  const [selectedVariant, setSelectedVariant] = useState(variants[0]);
  const { addItem } = useCartStore();

  const handleAddToCart = () => {
    addItem({
      id: `showerhead-${selectedVariant.name.toLowerCase()}`,
      name: "NO1 Filtered Showerhead",
      price: selectedVariant.price,
      quantity: 1,
      image: selectedVariant.image,
      variant: selectedVariant.name,
    });
  };

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif mb-4">Style How You Shower</h2>
          <p className="text-gray-500 uppercase tracking-widest text-[10px] font-bold">
            Choose the finish that feels right for your space.
          </p>
          <Link href="/collections/all" className="inline-block mt-4 text-xs font-bold uppercase tracking-widest hover:opacity-70 transition-opacity border-b border-black pb-1">
            View All Products →
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-square bg-[#f9f7f2] rounded-3xl overflow-hidden group">
            <Image
              src={selectedVariant.image}
              alt={selectedVariant.name}
              fill
              className="object-contain p-12 transition-transform duration-700 group-hover:scale-105"
            />
          </div>

          <div className="max-w-md">
            <h3 className="text-3xl font-serif mb-2">NO1 Filtered Showerhead</h3>
            <div className="flex items-center space-x-3 mb-6">
              <span className="text-2xl font-bold">${selectedVariant.price}</span>
              <span className="text-gray-400 line-through">${selectedVariant.compareAtPrice}</span>
            </div>

            <div className="mb-8">
              <p className="text-xs font-bold uppercase tracking-wider mb-4">
                Color: <span className="text-gray-500">{selectedVariant.name}</span>
              </p>
              <div className="flex space-x-4">
                {variants.map((v) => (
                  <button
                    key={v.name}
                    onClick={() => setSelectedVariant(v)}
                    className={`w-10 h-10 rounded-full border-2 transition-all p-0.5 ${
                      selectedVariant.name === v.name
                        ? "border-[#9bbcd1]"
                        : "border-transparent"
                    }`}
                  >
                    <div
                      className="w-full h-full rounded-full border border-black/10"
                      style={{ backgroundColor: v.color }}
                    />
                  </button>
                ))}
              </div>
            </div>

            <p className="text-sm text-gray-600 leading-relaxed mb-8">
              NUUD turns your daily rinse into a beauty ritual. Our triple-filtration
              system tackles the hidden irritants in tap water that mess with your
              skin and hair.
            </p>

            <ul className="space-y-3 mb-10">
              {["Calms sensitive skin, helps reduce acne, eczema and irritation", "Strengthens hair, fights breakage and clears product buildup", "3 pressure modes = spa experience, every time"].map((benefit, i) => (
                <li key={i} className="flex items-start space-x-3 text-sm">
                  <span className="text-[#9bbcd1] mt-1">✓</span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            <button 
              onClick={handleAddToCart}
              className="w-full bg-[#9bbcd1] text-white py-5 rounded-full text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-opacity shadow-lg"
            >
              Shop Filtered Showerhead
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

