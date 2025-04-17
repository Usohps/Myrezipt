// import { useNavigate } from "react-router-dom";
// import { AuthCard, AuthForm, AuthToggle } from "../../components/ui/auth";

// export default function ForgotPasswordPage() {
//   const navigate = useNavigate();

//   const resetFields = [{ name: "email", type: "email", label: "Email" }];

//   const handleReset = (e) => {
//     e.preventDefault();
//     // Handle password reset logic
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100">
//       <AuthCard title="Reset Password">
//         <AuthForm
//           fields={resetFields}
//           onSubmit={handleReset}
//           submitText="Send Reset Link"
//         />
//         <AuthToggle
//           text="Remember your password?"
//           linkText="Login"
//           onClick={() => navigate("/login")}
//         />
//       </AuthCard>
//     </div>
//   );
// }

import AuthWrapper from "../../components/ui/auth/AuthWrapper";

const ForgotPasswordPage = () => {
  return <AuthWrapper defaultType="forgot" />;
};

export default ForgotPasswordPage;
