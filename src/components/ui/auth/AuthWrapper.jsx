import { useState } from "react";
import AuthLayout from "./AuthLayout";
import LoginForm from "./LoginForm";
import SignupForm from "./SignUpForm";
import ForgotPassword from "./ForgotPassword";

// Accept the defaultType prop from the parent page
const AuthWrapper = ({ defaultType = "login" }) => {
  const [authType, setAuthType] = useState(defaultType); // Use defaultType here

  const authConfig = {
    login: {
      title: "Welcome Back",
      subtitle: "Enter your email and password to access your account",
      header: "Papers Fade. MyRezipt doesn't",
      description:
        "Let go of the stress. Keep your receipts safe, digital, and always ready when life calls for proof.",
    },
    signup: {
      title: "Create Your Account",
      subtitle: "Join us to preserve your important documents",
      header: "Papers Fade. MyRezipt doesn't",
      description:
        "Let go of the stress. Keep your receipts safe, digital, and always ready when life calls for proof.",
    },
    forgot: {
      title: "Reset Your Password",
      subtitle: "We'll help you regain access to your account",
      header: "Papers Fade. MyRezipt doesn't",
      description:
        "Let go of the stress. Keep your receipts safe, digital, and always ready when life calls for proof.",
    },
  };

  return (
    <AuthLayout
      header={authConfig[authType].header}
      description={authConfig[authType].description}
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
