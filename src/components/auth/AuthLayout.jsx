import React from "react";

const AuthLayout = ({ children }) => {
  return (
    <div>
      <div className="min-h-screen flex flex-col md:flex-row bg-white">
        {/* Left side - Persistent content */}
        <div className="hidden w-full md:w-1/2 bg-authbg bg-cover bg-center md:flex items-center justify-center p-8 text-white">
          <div className="max-w-md">
            <h1 className="text-4xl font-bold mb-4">
              Papers Fade. MyRezipt doesn't
            </h1>
            <p className="text-xl mb-8">
              Let go of the stress. Keep your receipts safe, digital, and always
              ready when life calls for proof.
            </p>
          </div>
        </div>

        {/* Right side - Changing content */}
        <div className="w-full md:w-1/2 flex items-center justify-center p-8">
          <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-sm">
            {children}
          </div>
        </div>
      </div>
      {/* Footer */}
      <div className="mt-12 text-center text-sm text-gray-500 flex justify-between px-2 lg:px-12">
        <p>© {new Date().getFullYear()} — Copyright. All Rights Reserved</p>
        <div className="mb-4">
          <a
            href="/privacy-policy"
            className="text-gray-700 hover:text-gray-900"
          >
            Privacy Policy
          </a>
          <span className="mx-2">•</span>
          <a href="/terms" className="text-gray-700 hover:text-gray-900">
            Terms & Conditions
          </a>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
