import { BsBell } from "react-icons/bs";
import { FaRegCircleUser } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Navbar = ({ role, kycStatus }) => {
  const { step, completed } = useSelector((state) => state.kyc);

  // Total steps excluding Review
  const totalSteps = 3;
  const progress = completed ? totalSteps : Math.min(step, totalSteps);

  // Determine route to navigate user to the appropriate KYC step
  // const kycRoute = completed || step === 0 ? '/dashboard/kyc' : `/dashboard/kyc/step/${step}`;

  return (
    <>
      {role === "seller" && kycStatus === "verified" ? (
        <div>
          <div className="mb-4 p-4 bg-yellow-100 border border-yellow-300 rounded text-yellow-800">
            <span className="text-red-500">⚠</span> KYC verification pending ({progress}/{totalSteps})
            {/* <Link to={kycRoute} className="ml-1 underline">
              here
            </Link> */}
            .
          </div>
          <div className="w-full flex justify-between items-center p-4 text-black">
            <div className="text-sm flex items-center gap-2">
              KYC verification
            </div>
            <div className="flex items-center gap-4">
              <button className="border border-gray-400 text-red-400 px-4 py-1 rounded-full text-xs">
                Inactive
              </button>
              <BsBell className="h-6 w-6" />
              <FaRegCircleUser className="h-6 w-6" />
            </div>
          </div>
        </div>
      ) : (
        <div>
          <div className="mb-4 p-4 bg-green-100 border border-green-300 rounded text-green-800">
            KYC Verification Successful
            {/* <Link to="/dashboard/kyc" className="ml-1 underline">
              here
            </Link> */}
            .
          </div>
          <div className="w-full flex justify-between items-center p-4 text-black">
            <div className="text-sm flex items-center gap-2">
              KYC verification
            </div>
            <div className="flex items-center gap-4">
              <button className="border border-green-400 text-green-400 px-4 py-1 rounded-full text-xs">
                Active
              </button>
              <BsBell className="h-6 w-6" />
              <FaRegCircleUser className="h-6 w-6" />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
