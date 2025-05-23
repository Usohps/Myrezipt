import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthLayout from "../../components/auth/AuthLayout";
import AuthForm from "../../components/auth/AuthForm";

const SignupSeller = () => {
  const [formData, setFormData] = useState({
    businessName: "",
    email: "",
    password: "",
    userType: "seller",
  });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      console.log("Seller signup data:", formData);
      setIsLoading(false);
      navigate("/login");
    }, 1000);
  };

  return (
    <AuthLayout>
      <AuthForm
        title="Sign Up For Free"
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
            required: true,
          },
          {
            label: "Email Address",
            id: "email",
            name: "email",
            type: "email",
            placeholder: "Enter your email address",
            value: formData.email,
            onChange: handleChange,
            required: true,
          },
          {
            label: "Password",
            id: "password",
            name: "password",
            type: "password",
            placeholder: "Enter your password",
            value: formData.password,
            onChange: handleChange,
            required: true,
          },
        ]}
        buttons={[
          {
            text: "Sign Up",
            type: "submit",
            variant: "primary",
            onClick: handleSubmit,
            loading: isLoading,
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
      />
    </AuthLayout>
  );
};

export default SignupSeller;
