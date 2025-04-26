// import { useSearchParams } from "react-router-dom";
// import {
//   AuthLayout,
//   ForgotPassword,
//   LoginForm,
//   MultiRoleSignUpForm,
// } from "../../components/auth";

// const AuthPage = () => {
//   const [searchParams] = useSearchParams();
//   const type = searchParams.get("type") || "login";
//   const step = searchParams.get("step") || "request";

//   const authConfig = {
//     login: {
//       title: "Welcome Back",
//       subtitle: "Enter your email and password to access your account",
//       header: "Papers Fade. MyRezipt doesn't",
//       description:
//         "Let go of the stress. Keep your receipts safe, digital, and always ready.",
//     },
//     signup: {
//       title: "Sign Up For Free",
//       subtitle:
//         "Join in 60 seconds. Manage, share, or receive receipts without the paperwork",
//       header: "Papers Fade. MyRezipt doesn't",
//       description:
//         "Let go of the stress. Keep your receipts safe, digital, and always ready.",
//     },
//     forgot: {
//       title:
//         step === "verify"
//           ? "Email Verification"
//           : step === "reset"
//           ? "Create New Password"
//           : "Reset Your Password",
//       subtitle:
//         step === "verify"
//           ? "We've sent a verification email"
//           : step === "reset"
//           ? "Enter your new password below"
//           : "Enter your email to receive reset instructions",
//       header: "Papers Fade. MyRezipt doesn't",
//       description:
//         "Let go of the stress. Keep your receipts safe, digital, and always ready.",
//     },
//   };

//   const renderAuthComponent = () => {
//     switch (type) {
//       case "login":
//         return (
//           <LoginForm
//             onSignup={() => (window.location.search = "?type=signup")}
//             onForgot={() =>
//               (window.location.search = "?type=forgot&step=request")
//             }
//           />
//         );
//       case "signup":
//         return (
//           <MultiRoleSignUpForm
//             onLoginClick={() => (window.location.search = "?type=login")}
//           />
//         );
//       case "forgot":
//         return (
//           <ForgotPassword
//             step={step}
//             onLoginClick={() => (window.location.search = "?type=login")}
//             onRequestSubmit={() =>
//               (window.location.search = "?type=forgot&step=verify")
//             }
//             onResetSubmit={() =>
//               (window.location.search = "?type=forgot&step=complete")
//             }
//             onResetClick={() =>
//               (window.location.search = "?type=forgot&step=reset")
//             }
//           />
//         );
//       default:
//         return (
//           <LoginForm
//             onSignup={() => (window.location.search = "?type=signup")}
//             onForgot={() =>
//               (window.location.search = "?type=forgot&step=request")
//             }
//           />
//         );
//     }
//   };

//   return <AuthLayout {...authConfig[type]}>{renderAuthComponent()}</AuthLayout>;
// };

// export default AuthPage;
import { useSearchParams, useNavigate } from "react-router-dom";
import {
  AuthLayout,
  ForgotPassword,
  LoginForm,
  MultiRoleSignupForm,
} from "../../components/auth";
import EmailVerification from "../../components/auth/EmailVerification";

const AuthPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const type = searchParams.get("type") || "login";
  const step = searchParams.get("step") || "request";
  const email = searchParams.get("email") || "";

  const updateUrl = (params) => {
    navigate(`?${new URLSearchParams(params).toString()}`);
  };

  const authConfig = {
    login: {
      title: "Welcome Back",
      subtitle: "Enter your email and password to access your account",
      header: "Papers Fade. MyRezipt doesn't",
      description:
        "Let go of the stress. Keep your receipts safe, digital, and always ready.",
    },
    signup: {
      title: "Sign Up For Free",
      subtitle:
        "Join in 60 seconds. Manage, share, or receive receipts without the paperwork",
      header: "Papers Fade. MyRezipt doesn't",
      description:
        "Let go of the stress. Keep your receipts safe, digital, and always ready.",
    },
    forgot: {
      title:
        step === "verify"
          ? "Email Verification"
          : step === "reset"
          ? "Create New Password"
          : "Reset Your Password",
      subtitle:
        step === "verify"
          ? "We've sent a verification email"
          : step === "reset"
          ? "Enter your new password below"
          : "Enter your email to receive reset instructions",
      header: "Papers Fade. MyRezipt doesn't",
      description:
        "Let go of the stress. Keep your receipts safe, digital, and always ready.",
    },
    verify: {
      title: "Email Verification",
      subtitle: `We've sent a verification code to ${email}`,
      header: "Papers Fade. MyRezipt doesn't",
      description:
        "Let go of the stress. Keep your receipts safe, digital, and always ready.",
    },
  };

  const renderAuthComponent = () => {
    switch (type) {
      case "login":
        return (
          <LoginForm
            onSignup={() => updateUrl({ type: "signup" })}
            onForgot={() => updateUrl({ type: "forgot", step: "request" })}
          />
        );
      case "signup":
        return (
          <MultiRoleSignupForm
            onLoginClick={() => updateUrl({ type: "login" })}
            onVerificationStart={(email) =>
              updateUrl({ type: "verify", email })
            }
          />
        );
      case "forgot":
        return (
          <ForgotPassword
            step={step}
            onLoginClick={() => updateUrl({ type: "login" })}
            onRequestSubmit={() =>
              updateUrl({ type: "forgot", step: "verify" })
            }
            onResetSubmit={() =>
              updateUrl({ type: "forgot", step: "complete" })
            }
            onResetClick={() => updateUrl({ type: "forgot", step: "reset" })}
          />
        );
      case "verify":
        return (
          <EmailVerification
            email={email}
            onResendOTP={() => console.log("Resend OTP to", email)}
            onVerificationComplete={() => updateUrl({ type: "login" })}
            onLoginClick={() => updateUrl({ type: "login" })}
          />
        );
      default:
        return (
          <LoginForm
            onSignup={() => updateUrl({ type: "signup" })}
            onForgot={() => updateUrl({ type: "forgot", step: "request" })}
          />
        );
    }
  };

  return <AuthLayout {...authConfig[type]}>{renderAuthComponent()}</AuthLayout>;
};

export default AuthPage;
