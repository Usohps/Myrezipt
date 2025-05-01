import React, { useState } from "react";

const ResetPasswordForm = ({ onPasswordReset, onBackClick }) => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const validatePassword = (pwd) => {
    const errors = [];
    if (pwd.length < 8) errors.push("at least 8 characters");
    if (!/[A-Z]/.test(pwd)) errors.push("one uppercase letter");
    if (!/[a-z]/.test(pwd)) errors.push("one lowercase letter");
    if (!/[0-9]/.test(pwd)) errors.push("one number");
    if (!/[^A-Za-z0-9]/.test(pwd)) errors.push("one special character");

    if (errors.length > 0) {
      setPasswordError(`Password must contain: ${errors.join(", ")}`);
      return false;
    }
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validatePassword(password)) return;

    if (password !== confirmPassword) {
      setPasswordError("Passwords don't match");
      return;
    }

    onPasswordReset(password);
  };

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

      <div className="pt-4 text-center">
        <h2 className="text-xl font-semibold text-gray-900">
          Enter New Password
        </h2>
        <p className="mt-2 text-gray-600">
          Kindly enter your new password below.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1">
          <label className="block text-sm font-medium text-gray-700">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              validatePassword(e.target.value);
            }}
            placeholder="Enter your new password"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />
          <p className="text-xs mt-1 text-gray-500">
            Password must contain UpperCase, 6 Alphabets, and a Special
            Character
          </p>
        </div>

        <div className="space-y-1">
          <label className="block text-sm font-medium text-gray-700">
            Confirm Password
          </label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm password"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>

        {passwordError && (
          <p className="text-xs mt-1 text-red-500">{passwordError}</p>
        )}

        <button
          type="submit"
          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          Reset Password
        </button>
      </form>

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

export default ResetPasswordForm;
