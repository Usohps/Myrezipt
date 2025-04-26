// import { useState } from "react";

// const SellerSignupForm = ({ onLoginClick }) => {
//   const [formData, setFormData] = useState({
//     businessName: "",
//     email: "",
//     password: "",
//   });
//   const [passwordError, setPasswordError] = useState("");
//   const [rememberMe, setRememberMe] = useState(false);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });

//     if (name === "password") {
//       validatePassword(value);
//     }
//   };

//   const validatePassword = (password) => {
//     const errors = [];
//     if (password.length < 8) errors.push("at least 8 characters");
//     if (!/[A-Z]/.test(password)) errors.push("one uppercase letter");
//     if (!/[a-z]/.test(password)) errors.push("one lowercase letter");
//     if (!/[0-9]/.test(password)) errors.push("one number");
//     if (!/[^A-Za-z0-9]/.test(password)) errors.push("one special character");

//     setPasswordError(errors.length ? `Must contain: ${errors.join(", ")}` : "");
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Seller signup submitted", formData);
//   };

//   return (
//     <form onSubmit={handleSubmit} className="space-y-4">
//       <div className="space-y-1">
//         <label className="block text-sm font-medium text-gray-700">
//           Business Name
//         </label>
//         <input
//           type="text"
//           name="businessName"
//           value={formData.businessName}
//           onChange={handleChange}
//           placeholder="Enter your Business name"
//           className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//           required
//         />
//       </div>

//       <div className="space-y-1">
//         <label className="block text-sm font-medium text-gray-700">
//           Email Address
//         </label>
//         <input
//           type="email"
//           name="email"
//           value={formData.email}
//           onChange={handleChange}
//           placeholder="Enter your email address"
//           className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//           required
//         />
//       </div>

//       <div className="space-y-1">
//         <label className="block text-sm font-medium text-gray-700">
//           Password
//         </label>
//         <input
//           type="password"
//           name="password"
//           value={formData.password}
//           onChange={handleChange}
//           placeholder="Enter your password"
//           className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//           required
//         />
//         {passwordError && (
//           <p className="text-xs mt-1 text-gray-500">{passwordError}</p>
//         )}
//       </div>

//       <div className="flex items-center justify-between">
//         <div className="flex items-center">
//           <input
//             id="rememberMe"
//             name="rememberMe"
//             type="checkbox"
//             checked={rememberMe}
//             onChange={(e) => setRememberMe(e.target.checked)}
//             className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
//           />
//           <label
//             htmlFor="rememberMe"
//             className="ml-2 block text-sm text-gray-700"
//           >
//             Remember me
//           </label>
//         </div>
//         <button
//           type="button"
//           className="text-sm text-blue-600 hover:text-blue-500"
//         >
//           Forgot password?
//         </button>
//       </div>

//       <button
//         type="submit"
//         disabled={!!passwordError}
//         className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
//       >
//         Sign Up
//       </button>
//     </form>
//   );
// };

// export default SellerSignupForm;
// import { useState } from "react";
// import EmailVerification from "./EmailVerification";

// const SellerSignupForm = ({ onLoginClick }) => {
//   const [formData, setFormData] = useState({
//     businessName: "",
//     email: "",
//     password: "",
//   });
//   const [passwordError, setPasswordError] = useState("");
//   const [rememberMe, setRememberMe] = useState(false);
//   const [showVerification, setShowVerification] = useState(false);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });

//     if (name === "password") {
//       validatePassword(value);
//     }
//   };

//   const validatePassword = (password) => {
//     const errors = [];
//     if (password.length < 8) errors.push("at least 8 characters");
//     if (!/[A-Z]/.test(password)) errors.push("one uppercase letter");
//     if (!/[a-z]/.test(password)) errors.push("one lowercase letter");
//     if (!/[0-9]/.test(password)) errors.push("one number");
//     if (!/[^A-Za-z0-9]/.test(password)) errors.push("one special character");

//     setPasswordError(errors.length ? `Must contain: ${errors.join(", ")}` : "");
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // In a real app, you would send the data to your backend here
//     console.log("Seller signup submitted", formData);
//     setShowVerification(true);
//   };

//   const handleResendOTP = () => {
//     console.log("Resending OTP to", formData.email);
//     // API call to resend OTP would go here
//   };

//   const handleVerificationComplete = (verificationCode) => {
//     console.log("Verification complete with code:", verificationCode);
//     // Handle successful verification (e.g., redirect to dashboard)
//   };

//   if (showVerification) {
//     return (
//       <EmailVerification
//         email={formData.email}
//         onResendOTP={handleResendOTP}
//         onVerificationComplete={handleVerificationComplete}
//       />
//     );
//   }

//   return (
//     <form onSubmit={handleSubmit} className="space-y-4">
//       <div className="space-y-1">
//         <label className="block text-sm font-medium text-gray-700">
//           Business Name
//         </label>
//         <input
//           type="text"
//           name="businessName"
//           value={formData.businessName}
//           onChange={handleChange}
//           placeholder="Enter your Business name"
//           className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//           required
//         />
//       </div>

//       <div className="space-y-1">
//         <label className="block text-sm font-medium text-gray-700">
//           Email Address
//         </label>
//         <input
//           type="email"
//           name="email"
//           value={formData.email}
//           onChange={handleChange}
//           placeholder="Enter your email address"
//           className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//           required
//         />
//       </div>

//       <div className="space-y-1">
//         <label className="block text-sm font-medium text-gray-700">
//           Password
//         </label>
//         <input
//           type="password"
//           name="password"
//           value={formData.password}
//           onChange={handleChange}
//           placeholder="Enter your password"
//           className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//           required
//         />
//         {passwordError && (
//           <p className="text-xs mt-1 text-gray-500">{passwordError}</p>
//         )}
//       </div>

//       <div className="flex items-center justify-between">
//         <div className="flex items-center">
//           <input
//             id="rememberMe"
//             name="rememberMe"
//             type="checkbox"
//             checked={rememberMe}
//             onChange={(e) => setRememberMe(e.target.checked)}
//             className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
//           />
//           <label
//             htmlFor="rememberMe"
//             className="ml-2 block text-sm text-gray-700"
//           >
//             Remember me
//           </label>
//         </div>
//         <button
//           type="button"
//           className="text-sm text-blue-600 hover:text-blue-500"
//         >
//           Forgot password?
//         </button>
//       </div>

//       <button
//         type="submit"
//         disabled={!!passwordError}
//         className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
//       >
//         Sign Up
//       </button>
//     </form>
//   );
// };

// export default SellerSignupForm;
import { useState } from "react";
import EmailVerification from "./EmailVerification";

const SellerSignupForm = ({ onLoginClick }) => {
  const [formData, setFormData] = useState({
    businessName: "",
    email: "",
    password: "",
  });
  const [passwordError, setPasswordError] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showVerification, setShowVerification] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    if (name === "password") {
      validatePassword(value);
    }
  };

  const validatePassword = (password) => {
    const errors = [];
    if (password.length < 8) errors.push("at least 8 characters");
    if (!/[A-Z]/.test(password)) errors.push("one uppercase letter");
    if (!/[a-z]/.test(password)) errors.push("one lowercase letter");
    if (!/[0-9]/.test(password)) errors.push("one number");
    if (!/[^A-Za-z0-9]/.test(password)) errors.push("one special character");

    setPasswordError(errors.length ? `Must contain: ${errors.join(", ")}` : "");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, you would send the data to your backend here
    console.log("Seller signup submitted", formData);
    setShowVerification(true);
  };

  const handleResendOTP = () => {
    console.log("Resending OTP to", formData.email);
    // API call to resend OTP would go here
  };

  const handleVerificationComplete = async (verificationCode) => {
    setIsVerifying(true);
    try {
      // Simulate API verification
      console.log("Verifying code:", verificationCode);
      await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate network delay

      // On successful verification, redirect to login
      onLoginClick();
    } catch (error) {
      console.error("Verification failed:", error);
      setIsVerifying(false);
    }
  };

  if (showVerification) {
    return (
      <EmailVerification
        email={formData.email}
        onResendOTP={handleResendOTP}
        onVerificationComplete={handleVerificationComplete}
        isVerifying={isVerifying}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-1">
        <label className="block text-sm font-medium text-gray-700">
          Business Name
        </label>
        <input
          type="text"
          name="businessName"
          value={formData.businessName}
          onChange={handleChange}
          placeholder="Enter your Business name"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          required
        />
      </div>

      <div className="space-y-1">
        <label className="block text-sm font-medium text-gray-700">
          Email Address
        </label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email address"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          required
        />
      </div>

      <div className="space-y-1">
        <label className="block text-sm font-medium text-gray-700">
          Password
        </label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Enter your password"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          required
        />
        {passwordError && (
          <p className="text-xs mt-1 text-gray-500">{passwordError}</p>
        )}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <input
            id="rememberMe"
            name="rememberMe"
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label
            htmlFor="rememberMe"
            className="ml-2 block text-sm text-gray-700"
          >
            Remember me
          </label>
        </div>
        <button
          type="button"
          className="text-sm text-blue-600 hover:text-blue-500"
        >
          Forgot password?
        </button>
      </div>

      <button
        type="submit"
        disabled={!!passwordError}
        className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Sign Up
      </button>
    </form>
  );
};

export default SellerSignupForm;
