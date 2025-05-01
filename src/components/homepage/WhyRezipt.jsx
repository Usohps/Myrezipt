import Button from "../ui/Button";

export default function WhyRezipt() {
  return (
    <section id="why_rezipts" className="bg-white py-16 ">
      {/* Top Features */}
      <div className="container mx-auto flex flex-col md:flex-row items-center gap-8 lg:gap-24 px-4 lg:px-12 ">
        {/* Feature 1 */}
        <div className="text-center md:text-left flex-1 space-y-4">
          <img
            src="/receipt-text.svg"
            alt="Easy to Use"
            className="mx-auto md:mx-0 w-12 h-12"
          />
          <h2 className="text-xl font-semibold">Easy to Use</h2>
          <p className="text-gray-600">
            We provide you with an easy and seamless application to safely keep
            your receipts.
          </p>
        </div>

        {/* Feature 2 */}
        <div className="text-center md:text-left flex-1 space-y-4">
          <img
            src="/frame.svg"
            alt="Safe and Reliable"
            className="mx-auto md:mx-0 w-12 h-12"
          />
          <h2 className="text-xl font-semibold">Safe and Reliable</h2>
          <p className="text-gray-600">
            Myrezipt provides a trustworthy platform to keep your receipts
            securely.
          </p>
        </div>

        {/* Feature 3 */}
        <div className="text-center md:text-left flex-1 space-y-4">
          <img
            src="/profile-2user.svg"
            alt="Multiple Users"
            className="mx-auto md:mx-0 w-12 h-12"
          />
          <h2 className="text-xl font-semibold">Multiple Users</h2>
          <p className="text-gray-600">
            Available for both sellers and buyers, giving everyone an
            opportunity.
          </p>
        </div>
      </div>

      {/* Why Myrezipt Title */}
      <div className="text-center mt-20 px-4 ">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">Why Myrezipt?</h1>
        <p className="text-gray-600 max-w-xl mx-auto">
          Provide secure proof of ownership and build trust with buyers when you
          use Myrezipt.
        </p>
      </div>

      {/* Seller/Buyer Call-to-Actions */}
      <div className="container mx-auto flex flex-col lg:flex-row justify-between items-center gap-16 mt-16 px-4 ">
        {/* Left: Image + Seller CTA */}
        <div className="flex flex-col items-center lg:w-1/2 w-full justify-center lg:justify-start ">
          <img src="/whyreziptImg.svg" alt="Why Myrezipt Image" className="" />
          <Button
            label=" Get started as Seller"
            className="outline-none bg-gradient-to-r  md:w-[300px]  from-[#776AFE] to-[#5045E6] px-6 py-3 rounded-xl text-white hover:opacity-90 transition duration-200"
          />
        </div>

        {/* Right: Features list + Buyer CTA */}
        <div className="flex flex-col gap-6 lg:gap-8 lg:w-1/2">
          <h2 className="text-2xl md:text-4xl font-bold">
            Preview, Download and Save your Receipts with Myrezipt.
          </h2>
          <div className="space-y-4 lg:space-y-8">
            {[
              "Lifetime access to your product receipts.",
              "Easy to find during warranty, resale, or police checks.",
              "Peace of mind in one click.",
              "Retrieve proof of ownership.",
              "Access anytime, download when needed.",
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <img src="/checkedIcon.svg" alt="Check" className="mt-[-2px]" />
                <p className="text-gray-700">{item}</p>
              </div>
            ))}
          </div>
          <div className="flex justify-center md:justify-start ">
            <Button
              label=" Get started as Buyer"
              className="outline-none bg-gradient-to-r  md:w-[300px]  from-[#776AFE] to-[#5045E6] px-6 py-3 rounded-xl text-white hover:opacity-90 transition duration-200"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
