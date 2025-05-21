import React from "react";

const AuthToggle = ({ text, active = false, onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full py-2 px-4 border rounded-md text-sm font-medium ${
        active
          ? "bg-blue-100 border-blue-500 text-blue-700"
          : "border-gray-300 text-gray-700 hover:bg-gray-50"
      }`}
    >
      {text}
    </button>
  );
};

export default AuthToggle;
