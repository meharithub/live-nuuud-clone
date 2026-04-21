import Image from "next/image";
import { Play } from "lucide-react";

export default function HowToInstall() {
  return (
    <div className="pt-32">
      <section className="bg-[#f9f7f2] py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <h1 className="text-5xl md:text-7xl font-serif leading-[1.1]">NUUD’S Installation & Filter Replacement Guide</h1>
            <div className="relative aspect-[4/3] rounded-[3rem] overflow-hidden shadow-2xl">
              <Image
                src="/images/Showerhead_Filtered/nuud_image_150x.avif"
                alt="NUUD Showerhead"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-square rounded-[3rem] overflow-hidden bg-gray-100 group">
              <Image
                src="/images/Showerhead_Filtered/Details_sections/image_1_868359a1-affd-4660-bb8f-33b05874fe18.webp"
                alt="Installation Video"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 rounded-full bg-white/90 flex items-center justify-center shadow-2xl transform scale-90 group-hover:scale-100 transition-transform duration-300">
                  <Play size={36} fill="black" className="ml-1" />
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-4xl md:text-5xl font-serif mb-12">How To Install Your Nuud Filtered Showerhead</h2>
              <div className="space-y-12">
                {[
                  { title: "Remove Your Existing Showerhead", desc: "Use the included NUUD wrench to take off your existing showerhead." },
                  { title: "Secure Your NUUD Showerhead", desc: "Wrap the provided plumbers tape around the end of the shower pipe and twist on your NUUD showerhead until it feels snug." },
                  { title: "Check for Leaks", desc: "Turn on the water and inspect for any leaks!" },
                ].map((step, i) => (
                  <div key={i} className="flex space-x-10 group">
                    <span className="text-7xl font-serif text-[#9bbcd1]/30 leading-none group-hover:text-[#9bbcd1] transition-colors duration-500">{i+1}</span>
                    <div className="pt-2">
                      <h4 className="text-xl font-bold mb-3 uppercase tracking-wider">{step.title}</h4>
                      <p className="text-sm text-gray-500 leading-relaxed font-medium">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#f9f7f2]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-4xl md:text-5xl font-serif mb-4">How To Replace Your Nuud Filter</h2>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9bbcd1] mb-12">Replace Every 90 Days For Continued Results!</p>
              <div className="space-y-12">
                {[
                  { title: "Open the Housing", desc: "Push up on the outer rim of the NUUD showerhead shell (avoiding the winged tabs), and carefully pull the face outward about an inch." },
                  { title: "Swap the Filter", desc: "Twist the face gently in either direction until it pops off. Remove the old filter, insert the new one (press firmly until it clicks)." },
                  { title: "Close It Up", desc: "Push the face back into place until you hear a click. You’re all set for the next 90 days!" },
                ].map((step, i) => (
                  <div key={i} className="flex space-x-10 group">
                    <span className="text-7xl font-serif text-[#9bbcd1]/30 leading-none group-hover:text-[#9bbcd1] transition-colors duration-500">{i+1}</span>
                    <div className="pt-2">
                      <h4 className="text-xl font-bold mb-3 uppercase tracking-wider">{step.title}</h4>
                      <p className="text-sm text-gray-500 leading-relaxed font-medium">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2 relative aspect-square rounded-[3rem] overflow-hidden bg-gray-100 group shadow-2xl">
              <Image
                src="/images/Replacement_Filters/image_a327df47-1307-4e22-9572-c2184a2a4192.webp"
                alt="Replacement Video"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 rounded-full bg-white/90 flex items-center justify-center shadow-2xl transform scale-90 group-hover:scale-100 transition-transform duration-300">
                  <Play size={36} fill="black" className="ml-1" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

