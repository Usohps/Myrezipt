// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import AuthLayout from "../../components/Auth/AuthLayout";
// import AuthForm from "../../components/Auth/AuthForm";

// const Login = () => {
//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//   });
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Login data:", formData);
//     navigate("/dashboard");
//   };

//   return (
//     <AuthLayout>
//       <AuthForm
//         title="Welcome back"
//         description="Enter your email and password to access your account"
//         inputs={[
//           {
//             label: "Email Address",
//             id: "email",
//             name: "email",
//             type: "email",
//             placeholder: "Enter your email address",
//             value: formData.email,
//             onChange: handleChange,
//           },
//           {
//             label: "Password",
//             id: "password",
//             name: "password",
//             type: "password",
//             placeholder: "Enter your password",
//             value: formData.password,
//             onChange: handleChange,
//           },
//         ]}
//         buttons={[
//           {
//             text: "Sign In",
//             type: "submit",
//             variant: "primary",
//             fullWidth: true,
//             onClick: handleSubmit,
//           },
//         ]}
//         links={{
//           remember: true,
//           forgot: {
//             text: "Forgot password?",
//             href: "/auth/forgot-password",
//           },
//           alternate: {
//             prompt: "Don't have an account?",
//             text: "Sign Up",
//             href: "/auth/signup-seller",
//           },
//         }}
//         socialLogin
//         footerLinks
//       />
//     </AuthLayout>
//   );
// };

// export default Login;
// Login.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthLayout from "../../components/auth/AuthLayout";
import AuthForm from "../../components/auth/AuthForm";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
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
      setIsLoading(false);
      navigate("/dashboard");
    }, 1000);
  };

  return (
    <AuthLayout>
      <AuthForm
        title="Welcome back"
        description="Enter your email and password to access your account"
        inputs={[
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
            text: "Sign In",
            type: "submit",
            variant: "primary",
            onClick: handleSubmit,
            loading: isLoading,
          },
        ]}
        links={{
          remember: true,
          forgot: {
            text: "Forgot password?",
            href: "/auth/forgot-password",
          },
          alternate: {
            prompt: "Don't have an account?",
            text: "Sign Up",
            href: "/auth/signup-seller",
          },
        }}
        socialLogin
      />
    </AuthLayout>
  );
};

export default Login;
