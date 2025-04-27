import { useState } from "react";
import SellerSignupForm from "./SellerSignUpForm";
import BuyerSignupForm from "./BuyerSignUpForm";

const MultiRoleSignupForm = ({ onLoginClick, onForgot }) => {
  const [activeTab, setActiveTab] = useState("seller");

  return (
    <div className="space-y-6">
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
          <SellerSignupForm onLoginClick={onLoginClick} onForgot={onForgot} />
        ) : (
          <BuyerSignupForm onLoginClick={onLoginClick} onForgot={onForgot} />
        )}
      </div>
    </div>
  );
};

export default MultiRoleSignupForm;
