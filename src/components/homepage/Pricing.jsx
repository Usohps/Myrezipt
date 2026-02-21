import React, { useState } from "react";

const pricingPlans = [
  {
    title: "Starter",
    monthlyPrice: "Free",
    annualPrice: "Free",
    description: "For personal use and simple needs.",
    features: [
      "100% free",
      "Basic features included",
      "Secure cloud storage",
      "Limited to one user",
    ],
    buttonText: "Get Started",
    highlighted: false,
  },
  {
    title: "Pro",
    monthlyPrice: "$5",
    annualPrice: "$50",
    priceDetail: "/ per month",
    description: "For creators and startups who need more.",
    features: [
      "Unlimited Proofs",
      "Advanced Insights",
      "Download access",
      "Priority Support",
    ],
    buttonText: "Get Started",
    highlighted: true,
  },
  {
    title: "Business",
    monthlyPrice: "$10",
    annualPrice: "$100",
    priceDetail: "/ per month",
    description: "For teams who need full access.",
    features: [
      "Unlimited team uploads",
      "Includes all Pro features",
      "Team-based access control",
      "Premium & support + early feature access",
    ],
    buttonText: "Get Started",
    highlighted: false,
  },
];

export default function PricingSection() {
  const [billingCycle, setBillingCycle] = useState("monthly");

  return (
    <section
      id="pricing"
      className="min-h-screen relative bg-gradient-to-tr from-[#150B31] to-[#5045E6] flex items-center justify-center"
    >
      <div className="absolute inset-0 bg-gradient-to-tr from-[#150B31] to-[#5045E6] min-w-full min-h-full"></div>
      <div className=" relative  text-white py-20 px-4 flex flex-col items-center">
        <div className="text-center max-w-3xl mb-16">
          <div className="bg-[#776AFE00]">
            <p className="uppercase text-xs tracking-wide text-[#a0a0c0]">
              generate secure proof of ownership for yourself and easily for
              buyers
            </p>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 leading-tight text-white">
            Provide Secure Proof <br className="hidden md:block" />
            <span className="bg-gradient-to-t from-[#999999] to-white bg-clip-text text-transparent">
              Of Ownership
            </span>
          </h2>
          <p className="text-[#b8b8d9] mt-4 text-base md:text-lg">
            Simple, transparent pricing built for sellers who want to protect
            their buyers and store proof of ownership without limits or worries.
          </p>

          <div className="inline-flex mt-6 rounded-full bg-[#1e0e42] p-1">
            <button
              className={`px-5 py-2 rounded-full transition-colors duration-300 ${
                billingCycle === "monthly"
                  ? "bg-[#2c1d5f] text-white"
                  : "text-[#a0a0c0]"
              }`}
              onClick={() => setBillingCycle("monthly")}
            >
              Monthly
            </button>
            <button
              className={`px-5 py-2 rounded-full transition-colors duration-300 ${
                billingCycle === "annually"
                  ? "bg-[#2c1d5f] text-white"
                  : "text-[#a0a0c0]"
              }`}
              onClick={() => setBillingCycle("annually")}
            >
              Annually
            </button>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-3 w-full max-w-6xl">
          {pricingPlans.map((plan, index) => (
            <div
              key={index}
              className="rounded-3xl relative p-8 backdrop-blur-md border border-[#261c50] transition-transform transform hover:scale-105"
            >
              <h3 className="text-xl font-semibold mb-4">{plan.title}</h3>
              <div className="text-3xl font-bold mb-2">
                {billingCycle === "monthly"
                  ? plan.monthlyPrice
                  : plan.annualPrice}
                {plan.priceDetail && (
                  <span className="text-base font-medium">
                    {billingCycle === "monthly"
                      ? " / per month"
                      : " / per year"}
                  </span>
                )}
              </div>
              <p className="text-[#b8b8d9] mb-6">{plan.description}</p>
              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <div className="w-5 rounded-full border-2 border-white flex items-center justify-center text-sm font-bold text-white">
                      ✓
                    </div>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <button className="w-full py-2 rounded-full text-white bg-gradient-to-r from-[#b18fff] to-[#a481ff] hover:from-[#a481ff] hover:to-[#b18fff]">
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
