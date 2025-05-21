import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthLayout from "../../components/Auth/AuthLayout";
import AuthForm from "../../components/Auth/AuthForm";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Email submitted:", email);
    navigate("/auth/email-confirmation", { state: { email } });
  };

  return (
    <AuthLayout>
      <AuthForm
        title="Forgot Password"
        description="Please enter the email address associated with your account to continue."
        inputs={[
          {
            label: "Email Address",
            id: "email",
            name: "email",
            type: "email",
            placeholder: "Enter your email address",
            value: email,
            onChange: (e) => setEmail(e.target.value),
          },
        ]}
        buttons={[
          {
            text: "Send Instructions",
            type: "submit",
            variant: "primary",
            fullWidth: true,
            onClick: handleSubmit,
          },
        ]}
        links={{
          alternate: {
            prompt: "Remember your password?",
            text: "Sign In",
            href: "/login",
          },
        }}
        footerLinks
      />
    </AuthLayout>
  );
};

export default ForgotPassword;
