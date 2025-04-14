import React from "react";
import { FaUpload, FaShareAlt, FaCheckCircle, FaFileAlt } from "react-icons/fa";

const howItWorks = [
  {
    title: "Signup and upload Receipt.",
    description: "Sign up on receipt.it, fill sign-up details, upload the proof of purchase and assign it to the buyer.",
    icon: <FaUpload className="text-purple-300 text-3xl" />,
  },
  {
    title: "Invite buyer with unique link.",
    description: "Share unique link to buyer so they can log in to get access to their proof of ownership.",
    icon: <FaShareAlt className="text-purple-300 text-3xl" />,
  },
  {
    title: "Confirm and secure proof of ownership.",
    description: "Once buyer confirms, receipt is locked as a receipt is uploaded to create immutable record.",
    icon: <FaCheckCircle className="text-purple-300 text-3xl" />,
  },
  {
    title: "Receipt is stored and accessible.",
    description: "Both parties can access the receipt securely, immutably from anywhere, at any time.",
    icon: <FaFileAlt className="text-purple-300 text-3xl" />,
  },
];

const HowItWorks = () => {
  return (
    <section className="bg-gradient-to-br from-[#1a1a3d] to-[#1e1e5a] py-16 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">How it Works</h2>
        <p className="text-gray-300 max-w-xl mx-auto mb-12">
          A simple, secure way to manage, build trust and provide proof of ownership.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative z-10">
          {howItWorks.map((item, index) => (
            <div
              key={index}
              className="group relative bg-[#141427] border border-transparent hover:border-purple-500 hover:shadow-purple-500/30 rounded-2xl p-6 transition-all duration-300 overflow-hidden"
            >
              <div className="absolute bottom-4 right-4 opacity-70 group-hover:opacity-100 transition-opacity duration-300">
                {item.icon}
              </div>
              <h3 className="text-white text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-400 text-sm">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Optional: floating avatar between cards (if needed) */}
        {/* <div className="absolute left-1/2 top-[50%] transform -translate-x-1/2 -translate-y-1/2 z-20">
          <img src="/path-to-avatar.png" alt="avatar" className="w-16 h-16 rounded-full border-4 border-white shadow-lg" />
        </div> */}
      </div>
    </section>
  );
};

export default HowItWorks;
