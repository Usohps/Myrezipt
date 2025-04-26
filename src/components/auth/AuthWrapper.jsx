// import { useState } from "react";
// import AuthLayout from "./AuthLayout";
// import LoginForm from "./LoginForm";
// import ForgotPassword from "./ForgotPassword";
// import MultiRoleSignupForm from "./MultiRoleSignupForm";

// const AuthWrapper = ({ defaultType = "login" }) => {
//   const [authType, setAuthType] = useState(defaultType);

//   const authConfig = {
//     login: {
//       title: "Welcome Back",
//       subtitle: "Enter your email and password to access your account",
//       header: "Papers Fade. MyRezipt doesn't",
//       description:
//         "Let go of the stress. Keep your receipts safe, digital, and always ready when life calls for proof.",
//     },
//     signup: {
//       title: "Sign Up For Free",
//       subtitle:
//         "Join in 60 seconds. Manage, share, or receive receipts without the paperwork",
//       header: "Papers Fade. MyRezipt doesn't",
//       description:
//         "Let go of the stress. Keep your receipts safe, digital, and always ready when life calls for proof.",
//     },
//     forgot: {
//       title: "Reset Your Password",
//       subtitle: "We'll help you regain access to your account",
//       header: "Papers Fade. MyRezipt doesn't",
//       description:
//         "Let go of the stress. Keep your receipts safe, digital, and always ready when life calls for proof.",
//     },
//   };

//   return (
//     <AuthLayout
//       header={authConfig[authType].header}
//       description={authConfig[authType].description}
//       title={authConfig[authType].title}
//       subtitle={authConfig[authType].subtitle}
//     >
//       {authType === "login" && (
//         <LoginForm
//           onSignup={() => setAuthType("signup")}
//           onForgot={() => setAuthType("forgot")}
//         />
//       )}

//       {authType === "signup" && (
//         <MultiRoleSignupForm onLoginClick={() => setAuthType("login")} />
//       )}

//       {authType === "forgot" && (
//         <ForgotPassword onLoginClick={() => setAuthType("login")} />
//       )}
//     </AuthLayout>
//   );
// };

// export default AuthWrapper;
import { useState } from "react";
import AuthLayout from "./AuthLayout";
import LoginForm from "./LoginForm";
import ForgotPassword from "./ForgotPassword";
import MultiRoleSignupForm from "./MultiRoleSignupForm";
import EmailVerification from "./EmailVerification";

const AuthWrapper = ({ defaultType = "login" }) => {
  const [authType, setAuthType] = useState(defaultType);
  const [verificationEmail, setVerificationEmail] = useState("");

  const authConfig = {
    login: {
      title: "Welcome Back",
      subtitle: "Enter your email and password to access your account",
      header: "Papers Fade. MyRezipt doesn't",
      description:
        "Let go of the stress. Keep your receipts safe, digital, and always ready when life calls for proof.",
    },
    signup: {
      title: "Sign Up For Free",
      subtitle:
        "Join in 60 seconds. Manage, share, or receive receipts without the paperwork",
      header: "Papers Fade. MyRezipt doesn't",
      description:
        "Let go of the stress. Keep your receipts safe, digital, and always ready when life calls for proof.",
    },
    forgot: {
      title: "Reset Your Password",
      subtitle: "We'll help you regain access to your account",
      header: "Papers Fade. MyRezipt doesn't",
      description:
        "Let go of the stress. Keep your receipts safe, digital, and always ready when life calls for proof.",
    },
    verify: {
      title: "Email Verification",
      subtitle: `We've sent a verification code to ${verificationEmail}`,
      header: "Papers Fade. MyRezipt doesn't",
      description:
        "Let go of the stress. Keep your receipts safe, digital, and always ready when life calls for proof.",
    },
  };

  const handleVerificationStart = (email) => {
    setVerificationEmail(email);
    setAuthType("verify");
  };

  return (
    <AuthLayout
      header={authConfig[authType].header}
      description={authConfig[authType].description}
      title={authConfig[authType].title}
      subtitle={authConfig[authType].subtitle}
    >
      {authType === "login" && (
        <LoginForm
          onSignup={() => setAuthType("signup")}
          onForgot={() => setAuthType("forgot")}
        />
      )}

      {authType === "signup" && (
        <MultiRoleSignupForm
          onLoginClick={() => setAuthType("login")}
          onVerificationStart={handleVerificationStart}
        />
      )}

      {authType === "forgot" && (
        <ForgotPassword onLoginClick={() => setAuthType("login")} />
      )}

      {authType === "verify" && (
        <EmailVerification
          email={verificationEmail}
          onResendOTP={() => console.log("Resend OTP to", verificationEmail)}
          onVerificationComplete={() => setAuthType("login")}
          onLoginClick={() => setAuthType("login")}
        />
      )}
    </AuthLayout>
  );
};

export default AuthWrapper;
