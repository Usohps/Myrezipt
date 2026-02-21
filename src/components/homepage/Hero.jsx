import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section
      id="home"
      className="lg:px-24 flex flex-col items-center justify-center bg-herobg min-h-screen w-full bg-cover bg-center pt-16"
    >
      <div className="container lg:mt-0 relative flex flex-col md:flex-row justify-between items-center p-4 md:p-0 gap-8">
        {/* Text content */}
        <div className="w-full md:w-[60%] text-center md:text-left space-y-6">
          <div className="border border-white/40 mx-auto md:mx-0 rounded-lg w-fit px-4 py-2 text-white text-sm tracking-widest uppercase">
            #1 Receipt Management Tool
          </div>
          <h1 className="text-white text-3xl lg:text-6xl font-medium leading-tight">
            Never Lose a Receipt Again, Secure Your Purchase Proof Digitally!
          </h1>
          <p className="text-white/80 text-lg lg:w-[500px]">
            Store, access, and retrieve your proof of ownership anytime,
            anywhere. Hassle-free &amp; secure.
          </p>
          <div className="flex items-center flex-col sm:flex-row md:justify-start gap-4 pt-2">
            <button
              onClick={() => navigate("/auth/signup-seller")}
              className="bg-gradient-to-r from-[#776AFE] to-[#5045E6] w-full sm:w-auto px-8 py-3 rounded-xl text-white font-semibold hover:opacity-90 active:scale-95 transition-all duration-200"
            >
              Try Rezipt for free
            </button>
            <img src="/users.svg" className="w-32 flex-shrink-0" alt="Happy users" />
          </div>
        </div>

        {/* Hero image — float animation instead of pulse */}
        <div className="md:w-[40%] flex justify-center lg:justify-end">
          <img
            src="/hero_image.svg"
            alt="Receipt management dashboard preview"
            className="w-full max-w-md animate-float"
          />
        </div>
      </div>
    </section>
  );
}
