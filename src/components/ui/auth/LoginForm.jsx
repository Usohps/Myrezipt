import { useState } from "react";
const LoginForm = ({ onSignupClick, onForgotClick }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle login logic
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

      <div className="form-group">
        <label htmlFor="password">Password</label>
        <input
          type="password"
          id="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      <button
        type="button"
        onClick={onForgotClick}
        className="forgot-password-link"
      >
        Forgot password?
      </button>

      <button type="submit" className="auth-button primary">
        Sign In
      </button>

      <div className="auth-switch">
        Don't have an account?{" "}
        <button type="button" onClick={onSignupClick} className="auth-link">
          Sign Up
        </button>
      </div>
    </form>
  );
};

export default LoginForm;
