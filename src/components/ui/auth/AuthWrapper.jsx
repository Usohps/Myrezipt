import { useState } from "react";
import AuthLayout from "./AuthLayout";
import LoginForm from "./LoginForm";
import SignupForm from "./SignUpForm";
import ForgotPassword from "./ForgotPassword";

const AuthWrapper = () => {
  const [authType, setAuthType] = useState("login");

  const authConfig = {
    login: {
      title: "Welcome Back!",
      subtitle: "Sign in to access your account",
    },
    signup: {
      title: "Create Account",
      subtitle: "Get started with our platform",
    },
    forgot: {
      title: "Reset Password",
      subtitle: "We'll send you a reset link",
    },
  };

  return (
    <AuthLayout
      title={authConfig[authType].title}
      subtitle={authConfig[authType].subtitle}
    >
      {authType === "login" && (
        <LoginForm
          onSignupClick={() => setAuthType("signup")}
          onForgotClick={() => setAuthType("forgot")}
        />
      )}

      {authType === "signup" && (
        <SignupForm onLoginClick={() => setAuthType("login")} />
      )}

      {authType === "forgot" && (
        <ForgotPassword onLoginClick={() => setAuthType("login")} />
      )}
    </AuthLayout>
  );
};

export default AuthWrapper;
