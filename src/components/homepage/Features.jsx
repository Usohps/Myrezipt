import React from "react";

const features = [
  {
    title: "Cloud-Based Receipt Storage",
    img: "/f1.svg", // Make sure these paths are correct
  },
  {
    title: "Buyer-Seller Account Linking",
    img: "/f2.svg",
  },
  {
    title: "Instant Notification & Confirmation",
    img: "/f3.svg",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="bg-white py-16 px-4">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Features that make Myrezipt Unstoppable
        </h2>
        <p className="text-lg text-gray-600">
          Everything you need to store, share, secure proof of ownership with
          ease.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {features.map((feature, index) => (
          <div
            key={index}
            className="relative group rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow"
          >
            <img
              src={feature.img}
              alt={feature.title}
              className="w-full h-64 object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
              <p className="text-white text-lg font-semibold text-center">
                {feature.title}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;
