import React from "react";
import { FaArrowLeft } from "react-icons/fa";

const ForgotPasswordVerification = ({
  email,
  onResendEmail,
  onBackClick,
  onLoginClick,
}) => {
  const maskedEmail = email
    ? `${email.substring(0, 3)}******${email.substring(email.indexOf("@") - 2)}`
    : "your email";

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900">
          Papers Fade. MyRezipt doesn't
        </h1>
        <p className="mt-2 text-gray-600">
          Let go of the stress. Keep your receipts safe, digital, and always
          ready when life calls for proof.
        </p>
      </div>

      <button
        onClick={onBackClick}
        className="flex items-center text-blue-600 hover:text-blue-500"
      >
        <FaArrowLeft className="mr-1" />
        Back
      </button>

      <div className="pt-4 text-center">
        <h2 className="text-xl font-semibold text-gray-900">
          Email Verification
        </h2>
        <p className="mt-4 text-gray-600">
          A confirmation email has been sent to{" "}
          <span className="font-medium">{maskedEmail}</span>, click on the link
          to verify your email address.
        </p>
      </div>

      <div className="text-center">
        <button
          onClick={onResendEmail}
          className="text-blue-600 hover:text-blue-500 font-medium"
        >
          Resend Email
        </button>
      </div>

      <div className="text-center text-sm text-gray-600">
        Remember your password?{" "}
        <button
          type="button"
          onClick={onLoginClick}
          className="font-medium text-blue-600 hover:text-blue-500"
        >
          Sign In
        </button>
      </div>

      <div className="pt-6 border-t border-gray-200 text-xs text-gray-500">
        © 2025 — Copyright. All Rights reserved
        <div className="flex justify-center space-x-4 mt-2">
          <a href="#" className="hover:text-gray-700">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-gray-700">
            Terms & Conditions
          </a>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordVerification;
