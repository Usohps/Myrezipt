// ResetPasswordForm.js
import React, { useState } from "react";

const ResetPasswordForm = ({ onPasswordReset, onBackClick, isLoading }) => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showRequirements, setShowRequirements] = useState(false);

  // Password validation
  const hasUpperCase = /[A-Z]/.test(newPassword);
  const hasMinLength = newPassword.length >= 6;
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(newPassword);
  const isValidPassword = hasUpperCase && hasMinLength && hasSpecialChar;
  const passwordsMatch =
    newPassword === confirmPassword && confirmPassword !== "";

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isValidPassword && passwordsMatch) {
      onPasswordReset(newPassword);
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-4">Enter New Password</h2>
      <p className="mb-6">Kindly enter your new password below.</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="newPassword" className="block font-medium mb-2">
            Password
          </label>
          <input
            type="password"
            id="newPassword"
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter your new password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            onFocus={() => setShowRequirements(true)}
            onBlur={() => setShowRequirements(false)}
          />
          {showRequirements && (
            <div className="mt-2 text-sm text-gray-600">
              <p>Password must contain:</p>
              <ul className="list-disc pl-5">
                <li
                  className={hasUpperCase ? "text-green-500" : "text-gray-500"}
                >
                  At least one uppercase letter
                </li>
                <li
                  className={hasMinLength ? "text-green-500" : "text-gray-500"}
                >
                  Minimum 6 characters
                </li>
                <li
                  className={
                    hasSpecialChar ? "text-green-500" : "text-gray-500"
                  }
                >
                  At least one special character
                </li>
              </ul>
            </div>
          )}
        </div>

        <div>
          <label htmlFor="confirmPassword" className="block font-medium mb-2">
            Confirm Password
          </label>
          <input
            type="password"
            id="confirmPassword"
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Confirm password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          {confirmPassword && !passwordsMatch && (
            <p className="mt-1 text-sm text-red-500">Passwords do not match</p>
          )}
        </div>

        <button
          type="submit"
          className={`w-full py-2 px-4 rounded-md text-white transition-colors ${
            isValidPassword && passwordsMatch
              ? "bg-blue-600 hover:bg-blue-700"
              : "bg-gray-400 cursor-not-allowed"
          }`}
          disabled={!isValidPassword || !passwordsMatch || isLoading}
        >
          {isLoading ? "Resetting..." : "Reset Password"}
        </button>
      </form>

      <div className="mt-4 text-center">
        <button onClick={onBackClick} className="text-blue-600 hover:underline">
          Back
        </button>
      </div>
    </div>
  );
};

export default ResetPasswordForm;
