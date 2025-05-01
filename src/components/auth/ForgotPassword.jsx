// ForgotPasswordForm.js
import React, { useState } from "react";

const ForgotPasswordForm = ({ onLoginClick, onRequestSubmit, isLoading }) => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onRequestSubmit(email);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Forgot Password</h2>
      <p className="mb-6">
        Please enter the email address associated with your account to continue.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="email" className="block font-medium mb-2">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50"
          disabled={isLoading}
        >
          {isLoading ? "Sending..." : "Send Instructions"}
        </button>
      </form>

      <div className="mt-4 text-center">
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

export default ForgotPasswordForm;
