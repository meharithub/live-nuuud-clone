import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-[90vh] min-h-[600px] flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/Showerhead_Filtered/4NUUD_Amazon_Images_2000x2000_09.29.2025_1.webp"
          alt="NUUD Shower Experience"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-black/5" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-2xl bg-white/10 backdrop-blur-sm p-8 md:p-12 rounded-2xl border border-white/20">
          <h1 className="text-4xl md:text-6xl font-serif leading-[1.1] mb-6 text-white drop-shadow-md">
            Every Shower Could Be Feeding Your Acne, Dandruff & Hair Breakage.
          </h1>
          <p className="text-lg font-medium mb-10 text-white drop-shadow-sm">
            We Filter 99% Of Heavy Metals & Chlorine
          </p>
          <Link
            href="/products/no1-filtered-showerhead"
            className="inline-block bg-white text-black px-10 py-5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#9bbcd1] hover:text-white transition-all duration-300 shadow-xl"
          >
            Shop Filtered Showerhead
          </Link>
        </div>
      </div>
    </section>
  );
}

