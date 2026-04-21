import { Play, Star } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const testimonials = [
  {
    id: 1,
    image: "/images/Water-Quality/ambassador_page/45bfb1e2a6a7c7a17d83d7ec657d4c63_b6f0c4c4-e27e-4335-b185-e2b28b1ba3a5.webp",
    name: "Sarah M.",
  },
  {
    id: 2,
    image: "/images/Water-Quality/Shower_Glow-Up/26e33fef41ba6654482d330d5d75dde7.webp",
    name: "Jessica L.",
  },
  {
    id: 3,
    image: "/images/Water-Quality/Shower_Glow-Up/WhatsApp_Image_2025-07-03_at_14.56.40_ab3c224c.webp",
    name: "Michael R.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-serif mb-2">Customer Testimonials</h2>
            <div className="flex items-center space-x-2 mb-4">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">175 Reviews</span>
            </div>
            <p className="text-gray-500 uppercase tracking-widest text-[10px] font-bold">
              Healthier skin and hair starts here.
            </p>
          </div>
          <Link href="/pages/reviews" className="text-xs font-bold uppercase tracking-widest hover:opacity-70 transition-opacity border-b border-black pb-1 mb-1">
            View More Reviews →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.id} className="relative aspect-[9/16] rounded-3xl overflow-hidden group shadow-lg">
              <Image
                src={t.image}
                alt={t.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
                <div className="bg-white/90 p-4 rounded-full transform scale-90 group-hover:scale-100 transition-transform duration-300">
                  <Play size={24} fill="black" className="ml-1" />
                </div>
              </div>
              <div className="absolute bottom-6 left-6 text-white font-bold text-sm drop-shadow-md">
                {t.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

