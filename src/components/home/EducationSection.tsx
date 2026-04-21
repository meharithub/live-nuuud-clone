import Image from "next/image";
import Link from "next/link";

export default function EducationSection() {
  return (
    <section className="py-24 bg-[#f9f7f2]">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-sm">
                <Image
                  src="/images/Water-Quality/Quality_Section/cc61dee8b5c0c60f50f70f474c722c8a.webp"
                  alt="Water Contaminants"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-sm">
                <Image
                  src="/images/Water-Quality/Quality_Section/3259047c199f1a6aa87ab79a773eb20d.webp"
                  alt="Healthy Skin"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="pt-12 space-y-4">
              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-sm">
                <Image
                  src="/images/Water-Quality/Quality_Section/f95f9f411f0f530728f0817fa15bb4f2.webp"
                  alt="Shiny Hair"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-sm">
                <Image
                  src="/images/Water-Quality/Shower_Glow-Up/80ac873df4de56da3a9c90fc2d3cde3d.webp"
                  alt="Shower Glow Up"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="max-w-md lg:ml-auto">
            <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
              Your Shower Is Sabotaging Your Hair & Skin
            </h2>
            <div className="space-y-6 text-base text-gray-700 leading-relaxed mb-10">
              <p>
                Tap water is full of chlorine and heavy metals that strip natural
                oils, dull your hair, and irritate your skin.
              </p>
              <p className="font-bold text-black">
                NUUD’s triple-filtration system removes those toxins which protects
                your hair, preserves color, and calms your skin!
              </p>
              <p>Stronger strands. Glowing skin. Every shower.</p>
            </div>
            <Link
              href="/products/no1-filtered-showerhead"
              className="inline-block bg-black text-white px-10 py-5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#9bbcd1] transition-all duration-300 shadow-xl"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

