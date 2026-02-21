import { BsBell } from "react-icons/bs";
import { FaRegCircleUser } from "react-icons/fa6";
import { useSelector } from "react-redux";

const Navbar = ({ role, kycStatus }) => {
  const { step, completed } = useSelector((state) => state.kyc);
  const totalSteps = 3;
  const progress = completed ? totalSteps : Math.min(step, totalSteps);

  const isVerified = kycStatus === "verified";

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-gray-100 shadow-sm">
      {/* KYC status banner */}
      {role === "seller" && (
        <div
          className={`px-4 py-2.5 text-sm flex items-center gap-2 ${
            isVerified
              ? "bg-green-50 border-b border-green-100 text-green-700"
              : "bg-amber-50 border-b border-amber-100 text-amber-700"
          }`}
        >
          <span>{isVerified ? "✅" : "⚠️"}</span>
          <span>
            {isVerified
              ? "KYC Verification Successful — your account is fully active."
              : `KYC verification pending (${progress}/${totalSteps} steps completed). Please complete verification to unlock all features.`}
          </span>
        </div>
      )}

      {/* Top bar */}
      <div className="flex items-center justify-between px-4 md:px-6 py-3">
        <p className="text-sm font-medium text-gray-600 hidden sm:block">
          KYC Status
        </p>
        <div className="flex items-center gap-4 ml-auto">
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold border ${
              isVerified
                ? "border-green-400 text-green-600 bg-green-50"
                : "border-red-300 text-red-500 bg-red-50"
            }`}
          >
            {isVerified ? "Active" : "Inactive"}
          </span>
          <button
            className="relative text-gray-500 hover:text-gray-800 transition-colors"
            aria-label="Notifications"
          >
            <BsBell className="h-5 w-5" />
          </button>
          <button
            className="text-gray-500 hover:text-gray-800 transition-colors"
            aria-label="User profile"
          >
            <FaRegCircleUser className="h-6 w-6" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

