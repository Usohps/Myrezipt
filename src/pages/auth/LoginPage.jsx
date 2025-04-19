// import { useNavigate } from "react-router-dom";
// import { AuthCard, AuthForm, AuthToggle } from "../../components/ui/auth";

// export default function LoginPage() {
//   const navigate = useNavigate();

//   const loginFields = [
//     { name: "email", type: "email", label: "Email" },
//     { name: "password", type: "password", label: "Password" },
//   ];

//   const handleLogin = (e) => {
//     e.preventDefault();
//     // Handle login logic
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100">
//       <AuthCard title="Login">
//         <AuthForm
//           fields={loginFields}
//           onSubmit={handleLogin}
//           submitText="Sign In"
//         />
//         <AuthToggle
//           text="Don't have an account?"
//           linkText="Sign Up"
//           onClick={() => navigate("/signup")}
//         />
//         <AuthToggle
//           text="Forgot password?"
//           linkText="Reset it"
//           onClick={() => navigate("/forgot-password")}
//         />
//       </AuthCard>
//     </div>
//   );
// }
import AuthWrapper from "../../components/ui/auth/AuthWrapper";

const LoginPage = () => {
  return <AuthWrapper defaultType="login" />;
};

export default LoginPage;
