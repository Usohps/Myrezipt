import { useNavigate } from "react-router-dom";

const features = [
  {
    icon: "/receipt-text.svg",
    alt: "Easy to Use",
    title: "Easy to Use",
    desc: "We provide you with an easy and seamless application to safely keep your receipts.",
  },
  {
    icon: "/frame.svg",
    alt: "Safe and Reliable",
    title: "Safe and Reliable",
    desc: "Myrezipt provides a trustworthy platform to keep your receipts securely.",
  },
  {
    icon: "/profile-2user.svg",
    alt: "Multiple Users",
    title: "Multiple Users",
    desc: "Available for both sellers and buyers, giving everyone an opportunity.",
  },
];

const benefitsList = [
  "Lifetime access to your product receipts.",
  "Easy to find during warranty, resale, or police checks.",
  "Peace of mind in one click.",
  "Retrieve proof of ownership.",
  "Access anytime, download when needed.",
];

export default function WhyRezipt() {
  const navigate = useNavigate();

  return (
    <section id="why_rezipts" className="bg-white py-16">
      {/* Top feature pillars */}
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-4 lg:px-12">
        {features.map(({ icon, alt, title, desc }) => (
          <div key={title} className="text-center md:text-left space-y-3">
            <img src={icon} alt={alt} className="mx-auto md:mx-0 w-12 h-12" />
            <h2 className="text-xl font-semibold">{title}</h2>
            <p className="text-gray-600 leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>

      {/* Why Myrezipt heading */}
      <div className="text-center mt-20 px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Myrezipt?</h2>
        <p className="text-gray-600 max-w-xl mx-auto">
          Provide secure proof of ownership and build trust with buyers when you
          use Myrezipt.
        </p>
      </div>

      {/* Seller / Buyer CTA block */}
      <div className="container mx-auto flex flex-col lg:flex-row justify-between items-center gap-12 mt-16 px-4">
        {/* Left: image + seller CTA */}
        <div className="flex flex-col items-center lg:w-1/2 gap-6">
          <img
            src="/whyreziptImg.svg"
            alt="Why Myrezipt visual"
            className="w-full max-w-sm"
          />
          <button
            onClick={() => navigate("/auth/signup-seller")}
            className="bg-gradient-to-r from-[#776AFE] to-[#5045E6] px-8 py-3 rounded-xl text-white font-semibold hover:opacity-90 active:scale-95 transition-all duration-200 w-full sm:w-auto"
          >
            Get started as Seller
          </button>
        </div>

        {/* Right: benefits list + buyer CTA */}
        <div className="flex flex-col gap-6 lg:w-1/2">
          <h2 className="text-2xl md:text-4xl font-bold">
            Preview, Download and Save your Receipts with Myrezipt.
          </h2>
          <ul className="space-y-4">
            {benefitsList.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <img src="/checkedIcon.svg" alt="" aria-hidden="true" className="mt-0.5 flex-shrink-0" />
                <p className="text-gray-700">{item}</p>
              </li>
            ))}
          </ul>
          <div className="flex justify-center md:justify-start">
            <button
              onClick={() => navigate("/auth/signup-user")}
              className="bg-gradient-to-r from-[#776AFE] to-[#5045E6] px-8 py-3 rounded-xl text-white font-semibold hover:opacity-90 active:scale-95 transition-all duration-200 w-full sm:w-auto"
            >
              Get started as Buyer
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

