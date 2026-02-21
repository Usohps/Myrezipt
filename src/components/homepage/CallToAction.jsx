import React from "react";

export default function CallToAction() {
  return (
    <section className="relative py-24 px-4 text-center bg-white overflow-hidden">
      {/* Subtle Grid Background */}
      {/* <div className="absolute inset-0 pointer-events-none bg-[url('/grid-bg.svg')] opacity-10 bg-center bg-contain"></div> */}

      <div className="relative z-10 max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-semibold text-[#1A1A1A] leading-tight mb-6">
          Ready to Ditch Paper Receipts <br className="hidden sm:block" />
          for Good?
        </h2>
        <p className="text-[#444] text-base md:text-lg mb-8">
          Get started in under 2 minutes. No stress. No learning curve. Just
          proof.
        </p>
        <button className="px-6 py-3 bg-gradient-to-r from-[#7B5FFF] to-[#5E4FFF] text-white font-medium rounded-xl shadow-md hover:from-[#5E4FFF] hover:to-[#7B5FFF] transition-all duration-300">
          Get Started
        </button>
      </div>
    </section>
  );
}
