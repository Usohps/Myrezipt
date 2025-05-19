import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthLayout from "../../components/Auth/AuthLayout";
import AuthForm from "../../components/Auth/AuthForm";

const SignupSeller = () => {
  const [formData, setFormData] = useState({
    businessName: "",
    email: "",
    password: "",
    userType: "seller",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Seller signup data:", formData);
    navigate("/auth/email-verification", { state: { email: formData.email } });
  };

  return (
    <AuthLayout>
      <AuthForm
        title="Create your seller account"
        toggles={[
          {
            text: "I am a Seller",
            active: true,
            onClick: () => navigate("/auth/signup-seller"),
          },
          {
            text: "I am a User",
            active: false,
            onClick: () => navigate("/auth/signup-user"),
          },
        ]}
        inputs={[
          {
            label: "Business Name",
            id: "businessName",
            name: "businessName",
            placeholder: "Enter your Business name",
            value: formData.businessName,
            onChange: handleChange,
          },
          {
            label: "Email Address",
            id: "email",
            name: "email",
            type: "email",
            placeholder: "Enter your email address",
            value: formData.email,
            onChange: handleChange,
          },
          {
            label: "Password",
            id: "password",
            name: "password",
            type: "password",
            placeholder: "Enter your password",
            value: formData.password,
            onChange: handleChange,
            helpText:
              "Password must contain UpperCase, 6 Alphabets, and a Special Character",
          },
        ]}
        buttons={[
          {
            text: "Sign Up",
            type: "submit",
            variant: "primary",
            fullWidth: true,
            onClick: handleSubmit,
          },
        ]}
        links={{
          alternate: {
            prompt: "Already have an account?",
            text: "Sign In",
            href: "/login",
          },
        }}
        socialLogin
        footerLinks
      />
    </AuthLayout>
  );
};

export default SignupSeller;
