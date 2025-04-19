import React from "react";

const features = [
  {
    title: "Cloud-Based Receipt Storage",
    img: "public/f1.svg", // replace with actual path or use <img src={require()} />
  },
  {
    title: "Buyer-Seller Account Linking",
    img: "public/f2.svg",
  },
  {
    title: "Instant Notification & Confirmation",
    img: "/public/f3.svg",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="bg-white text-black py-16 px-4">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h2 className="text-2xl md:text-4xl font-semibold ">
          Features that make Myrezipt Unstoppable
        </h2>
        <p className="mt-4 text-gray-400 text-sm md:text-base">
          Everything you need to store, share, secure proof of ownership with
          ease.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {features.map((feature, index) => (
          <div key={index} className="flex flex-col items-center text-center">
            <img
              src={feature.img}
              alt={feature.title}
              className="w-full h-full object-contain mb-6"
            />
            <p className="text-black text-base">{feature.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;
