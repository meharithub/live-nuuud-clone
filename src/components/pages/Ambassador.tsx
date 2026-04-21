import Image from "next/image";
import { UserCheck, Package, Share2, Plus } from "lucide-react";

export default function Ambassador() {
  return (
    <div className="pt-32">
      <section className="bg-[#f9f7f2] py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="max-w-xl">
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#9bbcd1] mb-6">Ambassador Program</p>
              <h1 className="text-5xl md:text-7xl font-serif mb-8 leading-[1.1]">Cleaner Water. Bolder Mission.</h1>
              <p className="text-xl text-gray-600 mb-10 leading-relaxed">This is for creators who care - about clean water, skin health, and lasting change.</p>
              <button className="bg-[#9bbcd1] text-white px-12 py-5 rounded-full text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-all shadow-xl hover:shadow-[#9bbcd1]/20">
                Sign Up Now
              </button>
            </div>
            <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl">
              <Image
                src="/images/Water-Quality/ambassador_page/45bfb1e2a6a7c7a17d83d7ec657d4c63_b6f0c4c4-e27e-4335-b185-e2b28b1ba3a5.webp"
                alt="NUUD Ambassador"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#9bbcd1] text-white py-14">
        <div className="container mx-auto px-6 text-center max-w-4xl">
          <p className="text-2xl md:text-3xl font-serif italic leading-relaxed">"The NUUD Ambassador Program is a hand-selected group of creators who care & want to earn with purpose"</p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-serif uppercase tracking-wider">How It Works</h2>
        </div>
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: <UserCheck size={36} strokeWidth={1} />, title: "Apply", desc: "Submit your application to be considered. We personally review each one and will get back to you within 48 hours." },
            { icon: <Package size={36} strokeWidth={1} />, title: "Get Your NUUD", desc: "Once approved, you'll receive a special discount code to purchase your NUUD products, plus your own referral link to start sharing & earning." },
            { icon: <Share2 size={36} strokeWidth={1} />, title: "Share the Mission", desc: "Turn your daily routine into content that makes a difference & earns you commission along the way." },
          ].map((item, i) => (
            <div key={i} className="text-center p-14 border border-gray-100 rounded-[3rem] hover:shadow-2xl transition-all duration-500 group bg-white">
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-[#f9f7f2] text-[#9bbcd1] mb-10 group-hover:bg-[#9bbcd1] group-hover:text-white transition-colors duration-500 shadow-inner">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-6 uppercase tracking-[0.2em]">{item.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed font-medium">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 bg-[#f9f7f2]">
        <div className="container mx-auto px-6 text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-serif">Have Questions? We’ve Got Answers</h2>
        </div>
        <div className="max-w-4xl mx-auto px-6 space-y-6">
          {[
            "Who can become a NUUD ambassador?",
            "What do ambassadors get?",
            "Is it free to join?",
            "Do I have to post on social media?",
            "How will I know if I'm accepted?"
          ].map((q) => (
            <div key={q} className="bg-white p-8 rounded-[1.5rem] flex items-center justify-between shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
              <span className="text-xs md:text-sm font-bold uppercase tracking-[0.15em]">{q}</span>
              <div className="w-10 h-10 rounded-full bg-[#9bbcd1] text-white flex items-center justify-center font-bold group-hover:rotate-90 transition-transform">
                <Plus size={20} />
              </div>
            </div>
          ))}
          <div className="text-center mt-12">
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-8">Have any questions? Email us at hello@livenuud.com</p>
            <button className="bg-[#9bbcd1] text-white px-16 py-5 rounded-full text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-all shadow-xl">
              Join Now
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

