"use client";

import Image from "next/image";
import { submitLead } from "@/app/actions/leads";
import { useState } from "react";

export default function WaterReportSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (formData: FormData) => {
    setIsSubmitting(true);
    formData.append("type", "WATER_REPORT");
    const result = await submitLead(formData);
    setIsSubmitting(false);
    if (result.success) {
      setIsSuccess(true);
    }
  };

  return (
    <section className="py-24 bg-[#f9f7f2]">
      <div className="container mx-auto px-6">
        <div className="relative rounded-[3rem] overflow-hidden min-h-[600px] flex items-center shadow-2xl">
          <Image
            src="/images/Water-Quality/why_remove_Chlorine_section/0d39c942faa3bd103cd8f5d43e260c31.webp"
            alt="Water Analysis"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
          
          <div className="relative z-10 w-full lg:w-[45%] ml-auto p-10 md:p-16 bg-white/95 backdrop-blur-md m-6 md:m-12 rounded-[2.5rem] shadow-2xl">
            {isSuccess ? (
              <div className="text-center py-12">
                <h2 className="text-3xl font-serif mb-4">Thank You!</h2>
                <p className="text-gray-600">Your request for a free water report has been submitted.</p>
              </div>
            ) : (
              <>
                <h2 className="text-3xl md:text-4xl font-serif mb-6 leading-tight">
                  What’s Really In Your Shower Water?
                </h2>
                <p className="text-sm text-gray-700 leading-relaxed mb-8 font-medium">
                  Most tap water contains chemicals like chlorine, lead, and other hidden contaminants.
                  Get your <span className="font-bold text-black border-b border-[#9bbcd1]">free local water report</span> and find out what
                  you’re being exposed to—daily.
                </p>
                
                <form action={handleSubmit} className="space-y-4">
                  <input
                    name="email"
                    type="email"
                    placeholder="Enter your email address"
                    className="w-full px-6 py-4 rounded-full border border-gray-200 outline-none focus:ring-2 focus:ring-[#9bbcd1] transition-all text-sm"
                    required
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      name="name"
                      type="text"
                      placeholder="Enter your name"
                      className="px-6 py-4 rounded-full border border-gray-200 outline-none focus:ring-2 focus:ring-[#9bbcd1] transition-all text-sm"
                      required
                    />
                    <input
                      name="zipCode"
                      type="text"
                      placeholder="Enter Zip code"
                      className="px-6 py-4 rounded-full border border-gray-200 outline-none focus:ring-2 focus:ring-[#9bbcd1] transition-all text-sm"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#9bbcd1] text-white py-5 rounded-full text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-all duration-300 shadow-xl mt-4 disabled:opacity-50"
                  >
                    {isSubmitting ? "Submitting..." : "Get Free Water Report"}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

