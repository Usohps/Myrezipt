import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import AuthLayout from "../../components/Auth/AuthLayout";
import AuthForm from "../../components/Auth/AuthForm";

const EmailVerification = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [maskedEmail, setMaskedEmail] = useState("");
  const [countdown, setCountdown] = useState(30);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    if (location.state?.email) {
      setEmail(location.state.email);
      // Mask the email (e.g., vicr******ng@gmail.com)
      const [prefix, domain] = location.state.email.split("@");
      const maskedPrefix =
        prefix.slice(0, 4) + "*".repeat(6) + prefix.slice(-2);
      setMaskedEmail(`${maskedPrefix}@${domain}`);
    } else {
      navigate("/auth/signup-user");
    }
  }, [location, navigate]);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [countdown]);

  const handleResend = () => {
    console.log("Resending verification email to:", email);
    setCountdown(30);
    setCanResend(false);
  };

  const handleSignIn = () => {
    navigate("/login");
  };

  return (
    <AuthLayout>
      <AuthForm
        title="Email Verification"
        description={
          <>
            A confirmation email has been sent to <strong>{maskedEmail}</strong>
            , click on the link to verify your email address.
          </>
        }
        buttons={[
          {
            text: canResend ? "Resend Email" : `Resend in ${countdown}s`,
            type: "button",
            variant: "outline",
            fullWidth: true,
            onClick: handleResend,
            disabled: !canResend,
          },
          {
            text: "Back to Sign In",
            type: "button",
            variant: "primary",
            fullWidth: true,
            onClick: handleSignIn,
          },
        ]}
        footerLinks
      />
    </AuthLayout>
  );
};

export default EmailVerification;
