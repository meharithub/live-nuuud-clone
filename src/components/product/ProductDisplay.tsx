"use client";

import { useState } from "react";
import Image from "next/image";
import { Star, ChevronDown, ChevronUp, Minus, Plus } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";

const products = {
  "no1-filtered-showerhead": {
    name: "NO1 Filtered Showerhead",
    price: 99,
    compareAtPrice: 178,
    rating: 4.9,
    reviews: 175,
    description: "NUUD turns your daily rinse into a beauty ritual. Our triple-filtration system tackles the hidden irritants in tap water that mess with your skin and hair.",
    benefits: [
      "Calms sensitive skin, helps reduce acne, eczema and irritation",
      "Strengthens hair, fights breakage and clears product buildup",
      "3 pressure modes = spa experience, every time",
    ],
    variants: [
      { name: "Chrome", color: "#e5e7eb", image: "/images/Showerhead_Filtered/NO1_Filtered_Showerhead_Chrom.webp" },
      { name: "Black", color: "#1a1a1a", image: "/images/Showerhead_Filtered/NO1_Filtered_Showerhead_black.webp" },
      { name: "Brushed Nickel", color: "#a3a3a3", image: "/images/Showerhead_Filtered/No1_Filtered_Showerhead_BrushedNickel.webp" },
    ],
    gallery: [
      "/images/Showerhead_Filtered/NO1_Filtered_Showerhead_Chrom.webp",
      "/images/Showerhead_Filtered/1NUUD_Amazon_Images_2000x2000_11.20.2025_150x.avif",
      "/images/Showerhead_Filtered/3NUUD_Amazon_Images_1600x1600_10.03.2025_150x.avif",
      "/images/Showerhead_Filtered/5NUUD_Amazon_Images_1600x1600_10.03.2025_150x.avif",
    ]
  },
  "replacement-filter": {
    name: "Replacement Filter",
    price: 35,
    compareAtPrice: 50,
    rating: 4.9,
    reviews: 120,
    description: "Ensure your water stays pure with our 3-stage replacement filters. Replace every 90 days for optimal results.",
    benefits: [
      "Removes 99% of chlorine and heavy metals",
      "Protects skin and hair from harsh chemicals",
      "Easy 1-minute replacement process",
    ],
    variants: [
      { name: "Standard", color: "#ffffff", image: "/images/Replacement_Filters/9.webp" },
    ],
    gallery: [
      "/images/Replacement_Filters/9.webp",
      "/images/Replacement_Filters/1NUUD_Amazon_Images_2000x2000_11.20.2025_150x.avif",
      "/images/Replacement_Filters/4NUUD_Amazon_Images_2000x2000_09.29.2025_1_150x.avif",
      "/images/Replacement_Filters/5NUUD_Amazon_Images_1600x1600_10.03.2025.webp",
    ]
  }
};

export default function ProductDisplay({ handle }: { handle: string }) {
  const product = products[handle as keyof typeof products];
  if (!product) return <div className="pt-40 text-center">Product not found</div>;

  const [selectedVariant, setSelectedVariant] = useState(product.variants[0]);
  const [mainImage, setMainImage] = useState(product.gallery[0]);
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCartStore();

  const handleAddToCart = () => {
    addItem({
      id: `${handle}-${selectedVariant.name.toLowerCase()}`,
      name: product.name,
      price: product.price,
      quantity,
      image: selectedVariant.image || product.gallery[0],
      variant: selectedVariant.name,
    });
  };

  return (
    <section className="pt-32 pb-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Gallery */}
          <div className="lg:col-span-7 flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
            <div className="md:w-20 flex md:flex-col space-x-2 md:space-x-0 md:space-y-2 order-2 md:order-1 overflow-x-auto md:overflow-x-visible scrollbar-hide">
              {product.gallery.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setMainImage(img)}
                  className={`relative aspect-square w-16 md:w-full border-2 rounded-lg overflow-hidden flex-shrink-0 transition-all ${
                    mainImage === img ? "border-[#9bbcd1]" : "border-transparent bg-gray-50"
                  }`}
                >
                  <Image src={img} alt={`${product.name} ${i}`} fill className="object-contain p-1" />
                </button>
              ))}
            </div>
            <div className="flex-1 relative aspect-square bg-[#f9f7f2] rounded-3xl overflow-hidden order-1 md:order-2">
              <Image src={mainImage} alt={product.name} fill className="object-contain p-8 md:p-16" priority />
            </div>
          </div>

          {/* Details */}
          <div className="lg:col-span-5">
            <div className="flex items-center space-x-2 mb-4">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                {product.reviews} Reviews
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-serif mb-4 leading-tight">{product.name}</h1>
            
            <div className="flex items-center space-x-4 mb-8">
              <span className="text-3xl font-bold">${product.price}</span>
              <span className="text-gray-400 text-xl line-through">${product.compareAtPrice}</span>
              <span className="bg-[#9bbcd1] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                Save 45%
              </span>
            </div>

            {product.variants.length > 1 && (
              <div className="mb-8">
                <p className="text-[10px] font-bold uppercase tracking-widest mb-4">
                  Color: <span className="text-gray-400">{selectedVariant.name}</span>
                </p>
                <div className="flex space-x-4">
                  {product.variants.map((v) => (
                    <button
                      key={v.name}
                      onClick={() => {
                        setSelectedVariant(v);
                        setMainImage(v.image);
                      }}
                      className={`w-12 h-12 rounded-full border-2 transition-all p-1 ${
                        selectedVariant.name === v.name
                          ? "border-[#9bbcd1]"
                          : "border-transparent"
                      }`}
                    >
                      <div
                        className="w-full h-full rounded-full border border-black/10 shadow-inner"
                        style={{ backgroundColor: v.color }}
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center space-x-4 mb-8">
              <div className="flex items-center border border-gray-200 rounded-full h-14 px-6">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="hover:opacity-70 transition-opacity"
                >
                  <Minus size={16} strokeWidth={1.5} />
                </button>
                <span className="mx-6 font-bold w-6 text-center text-sm">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="hover:opacity-70 transition-opacity"
                >
                  <Plus size={16} strokeWidth={1.5} />
                </button>
              </div>
              <button 
                onClick={handleAddToCart}
                className="flex-1 bg-[#9bbcd1] text-white h-14 rounded-full text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-all duration-300 shadow-xl"
              >
                Add To Cart
              </button>
            </div>

            <div className="p-8 bg-[#f9f7f2] rounded-3xl mb-10">
              <p className="text-sm text-gray-700 leading-relaxed mb-6 font-medium">
                {product.description}
              </p>
              <ul className="space-y-3">
                {product.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-start space-x-3 text-xs">
                    <span className="text-[#9bbcd1] font-bold mt-0.5">✓</span>
                    <span className="font-semibold leading-relaxed">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Accordions */}
            <div className="border-t border-gray-100">
              {[
                "Product Details",
                "Why Remove Chlorine?",
                "Warranty & Shipping"
              ].map((title) => (
                <div key={title} className="border-b border-gray-100 py-5 flex items-center justify-between cursor-pointer group">
                  <span className="text-[10px] font-bold uppercase tracking-widest group-hover:opacity-70 transition-opacity">{title}</span>
                  <Plus size={14} className="text-gray-400 group-hover:text-black transition-colors" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

