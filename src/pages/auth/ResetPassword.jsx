import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import AuthLayout from "../../components/Auth/AuthLayout";
import AuthForm from "../../components/Auth/AuthForm";

const ResetPassword = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({
    password: "",
    confirmPassword: "",
  });
  const [isValid, setIsValid] = useState(false);

  const validatePassword = (password) => {
    const hasUpperCase = /[A-Z]/.test(password);
    const hasMinLength = password.length >= 6;
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

    let error = "";
    if (!hasUpperCase) error += "Include an uppercase letter. ";
    if (!hasMinLength) error += "At least 6 characters. ";
    if (!hasSpecialChar) error += "Include a special character.";

    return error.trim();
  };

  useEffect(() => {
    const passwordError = validatePassword(formData.password);
    const confirmError =
      formData.password !== formData.confirmPassword
        ? "Passwords do not match"
        : "";

    setErrors({
      password: passwordError,
      confirmPassword: confirmError,
    });

    setIsValid(
      !passwordError &&
        !confirmError &&
        formData.password &&
        formData.confirmPassword
    );
  }, [formData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isValid) {
      console.log("Password reset successful for:", location.state?.email);
      navigate("/login", { state: { passwordReset: true } });
    }
  };

  return (
    <AuthLayout>
      <AuthForm
        title="Enter New Password"
        description="Kindly enter your new password below."
        inputs={[
          {
            label: "Password",
            id: "password",
            name: "password",
            type: "password",
            placeholder: "Enter your new password",
            value: formData.password,
            onChange: handleChange,
            icon: "⏰️",
            error: errors.password,
            helpText:
              "Password must contain UpperCase, 6 Alphabets, and a Special Character",
          },
          {
            label: "Confirm Password",
            id: "confirmPassword",
            name: "confirmPassword",
            type: "password",
            placeholder: "Confirm password",
            value: formData.confirmPassword,
            onChange: handleChange,
            icon: "⏰️",
            error: errors.confirmPassword,
          },
        ]}
        buttons={[
          {
            text: "Reset Password",
            type: "submit",
            variant: "primary",
            fullWidth: true,
            onClick: handleSubmit,
            disabled: !isValid,
          },
        ]}
        footerLinks
      />
    </AuthLayout>
  );
};

export default ResetPassword;
