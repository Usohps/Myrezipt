import { useState } from "react";
import AuthLayout from "./AuthLayout";
import LoginForm from "./LoginForm";
import ForgotPasswordForm from "./ForgotPassword";
import MultiRoleSignupForm from "./MultiRoleSignupForm";
import EmailVerification from "./EmailVerification";
import ResetPasswordForm from "./ResetPasswordForm";

const AuthWrapper = ({ defaultType = "login" }) => {
  const [authType, setAuthType] = useState(defaultType);
  const [verificationEmail, setVerificationEmail] = useState("");
  const [resetEmail, setResetEmail] = useState("");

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
    reset: {
      title: "Enter New Password",
      subtitle: "Kindly enter your new password below",
      header: "Papers Fade. MyRezipt doesn't",
      description:
        "Let go of the stress. Keep your receipts safe, digital, and always ready.",
    },
    verifyReset: {
      title: "Email Verification",
      subtitle: `We've sent a reset link to ${resetEmail}`,
      header: "Papers Fade. MyRezipt doesn't",
      description:
        "Let go of the stress. Keep your receipts safe, digital, and always ready.",
    },
  };

  const handleVerificationStart = (email) => {
    setVerificationEmail(email);
    setAuthType("verify");
  };

  const handleResetRequest = (email) => {
    setResetEmail(email);
    setAuthType("verifyReset");
  };

  const handlePasswordReset = (newPassword) => {
    console.log(
      "Password reset for:",
      resetEmail,
      "New password:",
      newPassword
    );
    setAuthType("login");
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
        <ForgotPasswordForm
          onLoginClick={() => setAuthType("login")}
          onRequestSubmit={handleResetRequest}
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

      {authType === "verifyReset" && (
        <EmailVerification
          email={resetEmail}
          onResendOTP={() => console.log("Resend reset email to", resetEmail)}
          onVerificationComplete={() => setAuthType("reset")}
          onLoginClick={() => setAuthType("login")}
        />
      )}

      {authType === "reset" && (
        <ResetPasswordForm
          onPasswordReset={handlePasswordReset}
          onBackClick={() => setAuthType("verifyReset")}
        />
      )}
    </AuthLayout>
  );
};

export default AuthWrapper;
