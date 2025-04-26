import { useState } from "react";
import { FaGoogle } from "react-icons/fa6";
import SellerSignupForm from "./SellerSignUpForm";
import BuyerSignupForm from "./BuyerSignUpForm";

const MultiRoleSignupForm = ({ onLoginClick }) => {
  const [activeTab, setActiveTab] = useState("seller");

  const handleSignInClick = (e) => {
    e.preventDefault();
    onLoginClick(); // This should trigger the navigation to sign-in
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        {/* <p className="text-sm text-gray-600">
          Join in 60 seconds. Manage, share, or receive receipts without the
          paperwork.
        </p> */}
      </div>

      <div className="flex justify-center space-x-4">
        <button
          type="button"
          onClick={() => setActiveTab("seller")}
          className={`px-4 py-2 rounded-lg font-medium text-sm ${
            activeTab === "seller"
              ? "bg-blue-600 text-white shadow-md"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          } transition-colors duration-200`}
        >
          I am a Seller
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("buyer")}
          className={`px-4 py-2 rounded-lg font-medium text-sm ${
            activeTab === "buyer"
              ? "bg-blue-600 text-white shadow-md"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          } transition-colors duration-200`}
        >
          I am a User
        </button>
      </div>

      <div className="pt-2">
        {activeTab === "seller" ? (
          <SellerSignupForm onLoginClick={onLoginClick} />
        ) : (
          <BuyerSignupForm onLoginClick={onLoginClick} />
        )}
      </div>

      <div className="text-center text-sm text-gray-600">
        Already have an account?{" "}
        <button
          type="button"
          onClick={handleSignInClick}
          className="font-medium text-blue-600 hover:text-blue-500 focus:outline-none"
        >
          Sign In
        </button>
      </div>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-300" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-white text-gray-500">Or sign up with</span>
        </div>
      </div>

      <button
        type="button"
        className="w-full flex justify-center items-center py-2.5 px-4 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
      >
        <FaGoogle className="mr-3 text-gray-600" />
        Sign Up With Google
      </button>
    </div>
  );
};

export default MultiRoleSignupForm;
