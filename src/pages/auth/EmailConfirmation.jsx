import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import AuthLayout from "../../components/Auth/AuthLayout";
import AuthForm from "../../components/Auth/AuthForm";

const EmailConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [countdown, setCountdown] = useState(30);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    if (location.state?.email) {
      setEmail(location.state.email);
    } else {
      navigate("/auth/forgot-password");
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
    console.log("Resending email to:", email);
    setCountdown(30);
    setCanResend(false);
  };

  const handleEmailReceived = () => {
    navigate("/auth/reset-password", { state: { email } });
  };

  return (
    <AuthLayout>
      <AuthForm
        title="Check Your Email"
        description={`We've sent password reset instructions to ${email}`}
        buttons={[
          {
            text: "I received the email",
            type: "button",
            variant: "primary",
            fullWidth: true,
            onClick: handleEmailReceived,
          },
          {
            text: canResend ? "Resend Email" : `Resend in ${countdown}s`,
            type: "button",
            variant: "outline",
            fullWidth: true,
            onClick: handleResend,
            disabled: !canResend,
          },
        ]}
        links={{
          alternate: {
            prompt: "Enter a different email?",
            text: "Go back",
            href: "/auth/forgot-password",
          },
        }}
        footerLinks
      />
    </AuthLayout>
  );
};

export default EmailConfirmation;
