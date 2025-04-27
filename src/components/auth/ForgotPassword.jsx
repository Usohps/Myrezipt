import React, { useState } from "react";

const ForgotPasswordForm = ({ onLoginClick, onRequestSubmit }) => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await onRequestSubmit(email); // This should trigger the navigation to email confirmation
    } catch (error) {
      console.error("Error submitting forgot password:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900">
          Papers Fade. MyRezipt doesn't
        </h1>
        <p className="mt-2 text-gray-600">
          Let go of the stress. Keep your receipts safe, digital, and always
          ready.
        </p>
      </div>

      <div className="pt-4 text-center">
        <h2 className="text-xl font-semibold text-gray-900">Forgot Password</h2>
        <p className="mt-2 text-gray-600">
          Please enter the email address associated with your account to
          continue.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1">
          <label className="block text-sm font-medium text-gray-700">
            Email Address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-75"
        >
          {isSubmitting ? "Sending..." : "Send Instructions"}
        </button>
      </form>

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

export default ForgotPasswordForm;
