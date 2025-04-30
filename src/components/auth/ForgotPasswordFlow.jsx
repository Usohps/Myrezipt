// ForgotPasswordFlow.js
import React, { useState } from "react";
import ForgotPasswordForm from "./ForgotPassword";
import ForgotPasswordVerification from "./ForgotPasswordVerification";
import ResetPasswordForm from "./ResetPasswordForm";

const ForgotPasswordFlow = ({ onLoginClick, onComplete }) => {
  const [step, setStep] = useState("request"); // 'request', 'verify', 'reset'
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleRequestSubmit = async (email) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setEmail(email);
      setStep("verify");
    } catch (error) {
      console.error("Error sending reset email:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendEmail = async () => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log("Resent email to:", email);
    } catch (error) {
      console.error("Error resending email:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordReset = async (newPassword) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log("Password reset for", email);
      onComplete();
    } catch (error) {
      console.error("Error resetting password:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-sm">
      {step === "request" && (
        <ForgotPasswordForm
          onLoginClick={onLoginClick}
          onRequestSubmit={handleRequestSubmit}
          isLoading={isLoading}
        />
      )}

      {step === "verify" && (
        <ForgotPasswordVerification
          email={email}
          onResendEmail={handleResendEmail}
          onBackClick={() => setStep("request")}
          onLoginClick={onLoginClick}
          onVerificationComplete={() => setStep("reset")}
          isLoading={isLoading}
        />
      )}

      {step === "reset" && (
        <ResetPasswordForm
          onPasswordReset={handlePasswordReset}
          onBackClick={() => setStep("verify")}
          isLoading={isLoading}
        />
      )}
    </div>
  );
};

export default ForgotPasswordFlow;
