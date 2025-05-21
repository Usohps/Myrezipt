import React from "react";

const AuthButton = ({
  text,
  type = "button",
  onClick,
  fullWidth = false,
  variant = "primary",
  disabled = false,
  icon,
}) => {
  const baseClasses =
    "flex justify-center items-center py-2 px-4 border rounded-md shadow-sm text-sm font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors";

  const variantClasses = {
    primary: `border-transparent text-white ${
      disabled ? "bg-blue-400" : "bg-blue-600 hover:bg-blue-700"
    } focus:ring-blue-500`,
    outline:
      "border-gray-300 text-gray-700 bg-white hover:bg-gray-50 focus:ring-blue-500",
  };

  const widthClass = fullWidth ? "w-full" : "";

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses[variant]} ${widthClass}`}
    >
      {icon && <span className="mr-2">{icon}</span>}
      {text}
    </button>
  );
};

export default AuthButton;
