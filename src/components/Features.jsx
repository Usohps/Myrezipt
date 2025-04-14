
import {
  FaUpload,
  FaShareAlt,
  FaCheckCircle,
  FaFileAlt,
} from "react-icons/fa";
import GlowCard from "./GlowCard";

const cardData = [
  {
    title: "Signup and upload Receipt.",
    description:
      "Sign up on receipt.it, fill sign-up details, upload the proof of purchase and assign it to the buyer.",
    icon: FaUpload,
  },
  {
    title: "Invite buyer with unique link.",
    description:
      "Share unique link to buyer so they can log in to get access to their proof of ownership.",
    icon: FaShareAlt,
  },
  {
    title: "Confirm and secure proof of ownership.",
    description:
      "Once buyer confirms, receipt is locked as a receipt is uploaded to create immutable record.",
    icon: FaCheckCircle,
  },
  {
    title: "Receipt is stored and accessible.",
    description:
      "Both parties can access the receipt securely, immutably from anywhere, at any time.",
    icon: FaFileAlt,
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-gradient-to-br from-[#1a1a3d] to-[#1e1e5a] py-16 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          How it Works
        </h2>
        <p className="text-gray-300 max-w-xl mx-auto mb-12">
          A simple, secure way to manage, build trust and provide proof of ownership.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {cardData.map((card, i) => (
            <GlowCard
              key={i}
              title={card.title}
              description={card.description}
              icon={card.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

