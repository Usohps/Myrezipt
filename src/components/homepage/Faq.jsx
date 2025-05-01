import React, { useState } from "react";

const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const faqItems = [
    {
      question: "What is MyRezipt?",
      answer:
        "MyRezipt is a secure platform where sellers can upload gadgets and buyers can access them anytime, no paper, no stress.",
    },
    {
      question: "Is my data secure?",
      answer:
        "Yes, your data is securely encrypted. Only authorized users can access your uploaded receipts.",
    },
    {
      question: "Can buyers upload their own receipts?",
      answer:
        "Currently, only sellers can upload receipts. Buyer-upload support is coming soon.",
    },
    {
      question: "Can I delete or edit a receipt?",
      answer:
        "Yes, you can delete or edit receipts at any time from your dashboard.",
    },
  ];

  const toggleItem = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-16 px-6 lg:px-24 sm:px-10 bg-gradient-to-b from-[#0f0123] to-[#1d0538] text-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-x-24 items-start">
        {/* Left Side */}
        <div className="flex flex-col gap-y-20">
          <div>
            <div className="border border-[#FFFFFF ] w-[215px] rounded-3xl text-[#FFFFFF] text-center p-2 mb-4">
              <p>Key Questions and Answers</p>
            </div>
            <h1 className="text-4xl font-bold text-white mb-4 ">
              Frequently Asked Questions.
            </h1>
          </div>
          {/* Still have more questions? */}
          <div className="bg-[#1a0e37] rounded-xl p-8 shadow-lg border border-[#2d1a56]">
            <h2 className="text-3xl font-bold mb-4">
              Still have more questions?
            </h2>
            <p className="text-gray-300 mb-6">
              Still can’t find the answers to your questions? Send us an email
              and we’ll get back to you with a response as soon as possible.
            </p>
            <button className="px-6 py-3 bg-[#5f3dc4] text-white rounded-lg hover:bg-[#6c45de] transition">
              Send Email
            </button>
          </div>
        </div>

        {/* Right Side - FAQ Cards */}
        <div className="space-y-4">
          {faqItems.map((item, index) => (
            <div
              key={index}
              className={`bg-[#1a0e37] border rounded-lg transition-all duration-300 ${
                activeIndex === index ? "border-[#5f3dc4]" : "border-[#2d1a56]"
              }`}
            >
              <button
                onClick={() => toggleItem(index)}
                className="w-full flex justify-between items-center p-6 text-left"
              >
                <h3 className="text-lg font-semibold text-white">
                  {item.question}
                </h3>
                <svg
                  className={`w-5 h-5 text-white transform transition-transform ${
                    activeIndex === index ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {activeIndex === index && (
                <div className="px-6 pb-6 text-gray-300">
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
