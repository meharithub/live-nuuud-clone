import Image from "next/image";
import Testimonials from "@/components/home/Testimonials";
import WaterReportSection from "@/components/home/WaterReportSection";

export default function WaterQuality() {
  return (
    <div className="pt-32">
      {/* ... previous content ... */}
      <section className="relative h-[60vh] flex items-center overflow-hidden">
        <Image
          src="/images/Water-Quality/Image.webp"
          alt="Water Quality"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/20" />
        <div className="container mx-auto px-6 relative z-10 text-white">
          <h1 className="text-5xl md:text-7xl font-serif mb-6 drop-shadow-lg">Is Your Water As Clean As You Think?</h1>
          <button className="bg-white text-black px-10 py-5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#9bbcd1] hover:text-white transition-all shadow-xl">
            Get My Free Water Report
          </button>
        </div>
      </section>

      {/* 90% Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-square rounded-[3rem] overflow-hidden shadow-2xl">
              <Image
                src="/images/Water-Quality/Quality_Section/cc61dee8b5c0c60f50f70f474c722c8a.webp"
                alt="Contaminated Water"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <div className="flex items-center space-x-8 mb-10">
                <div className="w-32 h-32 rounded-full border-[8px] border-[#9bbcd1] flex items-center justify-center flex-shrink-0">
                  <span className="text-3xl font-bold">90%</span>
                </div>
                <p className="text-xl font-serif text-gray-700 leading-relaxed">Of Americans rely on municipal water systems (EPA), yet most of that water still contains chlorine, lead, pesticides, and other contaminants.</p>
              </div>
              <h2 className="text-4xl md:text-5xl font-serif mb-8">How Clean Is Your Shower Water?</h2>
              <div className="space-y-6 text-gray-700 leading-relaxed text-lg">
                <p>Even after treatment, water travels through aging pipes filled with rust, sediment, and heavy metals before reaching your shower. What’s more, the clean-water-alternatives often fall short of removing the hidden chemicals that can damage your skin barrier, mess with your hair, and disrupt your health over time.</p>
                <p className="font-bold text-black italic text-xl border-l-4 border-[#9bbcd1] pl-6 py-2">You’re not just drinking this water; you’re absorbing it through your skin with every single shower.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Triple Stage Section */}
      <section className="py-24 bg-[#f9f7f2]">
        <div className="container mx-auto px-6 text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif mb-4">Our Triple-Stage Filter Technology</h2>
          <p className="text-gray-500 uppercase tracking-widest text-[10px] font-bold">Scientific protection for every drop.</p>
        </div>
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "KDF-55", desc: "Removes chlorine, lead, mercury & other heavy metals through a redox process. Also reduces bacteria and algae for long-lasting performance.", img: "/images/Replacement_Filters/Our-Triple-Stage-Filter-Technology /1. KDF-55.webp" },
            { name: "Calcium Sulfite", desc: "Neutralizes chlorine up to 100x faster than carbon—even in hot water. Highly effective in short contact time, making it ideal for showers.", img: "/images/Replacement_Filters/Our-Triple-Stage-Filter-Technology /2.Calcium-Sulfite" },
            { name: "Activated Coconut Carbon", desc: "Traps toxins, organic compounds, and volatile chemicals for fresher, cleaner water.", img: "/images/Replacement_Filters/Our-Triple-Stage-Filter-Technology /3.Activated_Coconut_Carbon" },
          ].map((item, i) => (
            <div key={i} className="bg-white p-10 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all duration-500 group">
              <div className="relative aspect-square w-24 mx-auto mb-8 rounded-3xl overflow-hidden shadow-inner group-hover:scale-110 transition-transform duration-500">
                <Image src={item.img} alt={item.name} fill className="object-cover" />
              </div>
              <h3 className="text-xl font-bold mb-4 uppercase tracking-wider">{i+1}. {item.name}</h3>
              <p className="text-sm text-gray-500 leading-relaxed font-medium">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <Testimonials />
      <WaterReportSection />
    </div>
  );
}

