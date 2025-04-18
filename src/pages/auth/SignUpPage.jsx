// import { useNavigate } from "react-router-dom";
// import { AuthCard, AuthForm, AuthToggle } from "../../components/ui/auth";

// export default function SignupPage() {
//   const navigate = useNavigate();

//   const signupFields = [
//     { name: "name", type: "text", label: "Full Name" },
//     { name: "email", type: "email", label: "Email" },
//     { name: "password", type: "password", label: "Password" },
//     { name: "confirmPassword", type: "password", label: "Confirm Password" },
//   ];

//   const handleSignup = (e) => {
//     e.preventDefault();
//     // Handle signup logic
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100">
//       <AuthCard title="Sign Up">
//         <AuthForm
//           fields={signupFields}
//           onSubmit={handleSignup}
//           submitText="Create Account"
//         />
//         <AuthToggle
//           text="Already have an account?"
//           linkText="Login"
//           onClick={() => navigate("/login")}
//         />
//       </AuthCard>
//     </div>
//   );
// }

// import AuthWrapper from "../../components/ui/auth/AuthWrapper";

// const SignupPage = () => {
//   return <AuthWrapper defaultType="signup" />;
// };

// export default SignupPage;

import AuthWrapper from "../../components/ui/auth/AuthWrapper";

const SignupPage = () => {
  return <AuthWrapper defaultType="signup" />;
};

export default SignupPage;
