import GlowCard from "./GlowCard";

const cardData = [
  {
    title: "Signup and upload Receipt.",
    description:
      "Sign up on Myrezipt, fill in your details, upload the proof of purchase and assign it to the buyer.",
    iconSrc: "/profile.svg",
  },
  {
    title: "Invite buyer with unique link.",
    description:
      "Share a unique link to the buyer so they can log in and access their proof of ownership.",
    iconSrc: "/receive-square.svg",
  },
  {
    title: "Confirm and secure proof of ownership.",
    description:
      "Once the buyer confirms, the receipt is locked and uploaded to create an immutable record.",
    iconSrc: "/tick-circle.svg",
  },
  {
    title: "Receipt is stored and accessible.",
    description:
      "Both parties can securely access the receipt from anywhere, at any time.",
    iconSrc: "/receipt.svg",
  },
];

export default function InteractiveCard() {
  return (
    <div className="w-full px-4 py-12 lg:py-20 lg:px-16 text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
        How it Works
      </h2>
      <p className="text-gray-300 max-w-xl mx-auto mb-12">
        A simple, secure way to manage receipts, build trust, and provide proof
        of ownership.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {cardData.map((card, i) => (
          <GlowCard
            key={i}
            title={card.title}
            description={card.description}
            iconSrc={card.iconSrc}
          />
        ))}
      </div>
    </div>
  );
}

