import { useState } from "react";
import AuthLayout from "./AuthLayout";
import LoginForm from "./LoginForm";
import MultiRoleSignupForm from "../auth/MultiRoleSignUpForm";
import EmailVerification from "./EmailVerification";
import ForgotPasswordFlow from "./ForgotPasswordFlow";

const AuthWrapper = ({ defaultType = "login" }) => {
  const [authType, setAuthType] = useState(defaultType);
  const [verificationEmail, setVerificationEmail] = useState("");

  const authConfig = {
    login: {
      title: "Welcome Back",
      subtitle: "Enter your email and password to access your account",
      header: "Papers Fade. MyRezipt doesn't",
      description:
        "Let go of the stress. Keep your receipts safe, digital, and always ready.",
    },
    signup: {
      title: "Sign Up For Free",
      subtitle:
        "Join in 60 seconds. Manage, share, or receive receipts without the paperwork",
      header: "Papers Fade. MyRezipt doesn't",
      description:
        "Let go of the stress. Keep your receipts safe, digital, and always ready.",
    },
    forgot: {
      header: "Papers Fade. MyRezipt doesn't",
      description:
        "Let go of the stress. Keep your receipts safe, digital, and always ready.",
    },
    verify: {
      title: "Email Verification",
      subtitle: `We've sent a verification code to ${verificationEmail}`,
      header: "Papers Fade. MyRezipt doesn't",
      description:
        "Let go of the stress. Keep your receipts safe, digital, and always ready.",
    },
  };

  const handleVerificationStart = (email) => {
    setVerificationEmail(email);
    setAuthType("verify");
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
          onSignup={() => setAuthType("signup")}
          onForgot={() => setAuthType("forgot")}
        />
      )}

      {authType === "signup" && (
        <MultiRoleSignupForm
          onLoginClick={() => setAuthType("login")}
          onVerificationStart={handleVerificationStart}
          onForgot={() => setAuthType("forgot")}
        />
      )}

      {authType === "forgot" && (
        <ForgotPasswordFlow
          onLoginClick={() => setAuthType("login")}
          onComplete={() => setAuthType("login")}
        />
      )}

      {authType === "verify" && (
        <EmailVerification
          email={verificationEmail}
          onResendOTP={() => console.log("Resend OTP to", verificationEmail)}
          onVerificationComplete={() => setAuthType("login")}
          onLoginClick={() => setAuthType("login")}
        />
      )}
    </AuthLayout>
  );
};

export default AuthWrapper;
