// ForgotPasswordVerification.js
import React from "react";

const ForgotPasswordVerification = ({
  email,
  onResendEmail,
  onBackClick,
  onLoginClick,
  isLoading,
}) => {
  // Mask the email (e.g., vicr******ng@gmail.com)
  const maskEmail = (email) => {
    if (!email) return "";
    const [username, domain] = email.split("@");
    if (username.length <= 3) {
      return `${username[0]}***@${domain}`;
    }
    return `${username.substring(0, 3)}******${username.slice(-2)}@${domain}`;
  };

  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-4">Email Verification</h2>
      <p className="mb-6">
        A confirmation email has been sent to{" "}
        <span className="font-semibold">{maskEmail(email)}</span>, click on the
        link to verify your email address.
      </p>

      <div className="mb-8">
        <button
          onClick={onResendEmail}
          className="text-blue-600 hover:underline font-medium"
          disabled={isLoading}
        >
          {isLoading ? "Sending..." : "Resend Email"}
        </button>
      </div>

      <div className="flex justify-between text-sm">
        <button onClick={onBackClick} className="text-blue-600 hover:underline">
          Back
        </button>
        <button
          onClick={onLoginClick}
          className="text-blue-600 hover:underline"
        >
          Back to Login
        </button>
      </div>
    </div>
  );
};

export default ForgotPasswordVerification;
