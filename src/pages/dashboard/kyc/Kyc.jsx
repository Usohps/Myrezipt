import { Link } from "react-router-dom";

const KYCPage = () => {
  return (
    <div className="p-6 flex flex-col gap-8 items-center text-center">
      <h1 className="text-2xl font-semibold">
        Get Verified and Start Uploading Receipts Securely.
      </h1>
      <p className="text-gray-500 max-w-xl">
        Complete your KYC in a few simple steps. It helps us keep the platform
        safe, verify seller identity and give buyers confidence.
      </p>
      <div className="grid md:grid-cols-3 gap-6">
        {[
          {
            title: "Complete KYC",
            description:
              "Before you can share receipts or add products, you need to verify your identity. It only takes a few minutes.",
          },
          {
            title: "Generate & Share Receipts",
            description:
              "Easily create receipts tied to your products and link them to buyers once you are verified.",
          },
          {
            title: "Track Receipt Activity",
            description:
              "Monitor when buyers accept your receipts, see status updates, and stay in control of every upload.",
          },
        ].map((item, i) => (
          <div key={i} className="p-4 border rounded-lg hover:shadow-lg">
            <div className="w-12 h-12 mx-auto bg-purple-100 text-purple-500 rounded-full flex items-center justify-center text-xl font-bold">
              {i + 1}
            </div>
            <h2 className="mt-4 font-semibold">{item.title}</h2>
            <p className="text-sm text-gray-500 mt-2">{item.description}</p>
          </div>
        ))}
      </div>
      <button className="bg-[#5045E6] text-white px-6 py-2 rounded-lg hover:bg-purple-700 mt-6">
        <Link to="/dashboard/basic">Complete KYC </Link>
      </button>
    </div>
  );
};

export default KYCPage;
