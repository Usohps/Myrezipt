import React, { useState } from "react";
const ForgotPasswordForm = ({ onLoginClick }) => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle forgot password logic
  };

  return (
    <form onSubmit={handleSubmit} className="auth-form">
      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <button type="submit" className="auth-button primary">
        Reset Password
      </button>

      <div className="auth-switch">
        Remember your password?{" "}
        <button type="button" onClick={onLoginClick} className="auth-link">
          Sign In
        </button>
      </div>
    </form>
  );
};

export default ForgotPasswordForm;
