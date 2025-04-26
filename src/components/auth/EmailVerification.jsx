import { useState } from "react";

const EmailVerification = ({
  email,
  onResendOTP,
  onVerificationComplete,
  onLoginClick, // Add this prop for navigation
}) => {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [isVerified, setIsVerified] = useState(false);

  const handleChange = (e, index) => {
    const value = e.target.value;
    if (value && !/^[0-9]$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 3) {
      document.getElementById(`otp-${index + 1}`).focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const verificationCode = otp.join("");
    if (verificationCode.length === 4) {
      try {
        // Call the verification complete handler
        await onVerificationComplete(verificationCode);
        setIsVerified(true);
        // Redirect to login after a brief delay
        setTimeout(() => {
          onLoginClick();
        }, 1500);
      } catch (error) {
        console.error("Verification failed:", error);
      }
    }
  };

  if (isVerified) {
    return (
      <div className="text-center py-8">
        <div className="text-green-500 text-xl font-semibold mb-4">
          Verification Successful!
        </div>
        <p className="text-gray-600">Redirecting to login page...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 text-center">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Papers Fade. MyRezipi doesn't
        </h1>
        <p className="mt-2 text-gray-600">
          Let go of the stress. Keep your receipts safe, digital, and always
          ready.
        </p>
      </div>

      <div className="pt-4">
        <h2 className="text-xl font-semibold text-gray-900">
          Email Verification
        </h2>
        <p className="mt-2 text-gray-600">
          Please enter the 4-digit verification code sent to {email}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="flex justify-center space-x-3">
          {otp.map((digit, index) => (
            <input
              key={index}
              id={`otp-${index}`}
              type="text"
              maxLength="1"
              value={digit}
              onChange={(e) => handleChange(e, index)}
              className="w-16 h-16 text-center text-2xl border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              pattern="[0-9]"
              required
            />
          ))}
        </div>

        <button
          type="submit"
          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          Verify Account
        </button>
      </form>

      <div className="text-sm text-gray-600">
        Didn't receive the code?{" "}
        <button
          type="button"
          onClick={onResendOTP}
          className="font-medium text-blue-600 hover:text-blue-500"
        >
          Resend OTP
        </button>
      </div>
    </div>
  );
};

export default EmailVerification;
