const AuthLayout = ({ children, header, description, title, subtitle }) => {
  return (
    <div className="flex min-h-screen bg-gray-50  flex-col">
      <div className="flex">
        {/* Left side - Branding/Image */}
        <div className="hidden lg:block lg:w-1/2 bg-authbg bg-cover bg-center">
          <div className="flex h-full items-center justify-center p-12 bg-black bg-opacity-50">
            <div className="text-white max-w-md">
              <h1 className="text-5xl font-bold mb-4">{header}</h1>
              <p className="text-xl">{description}</p>
            </div>
          </div>
        </div>

        {/* Right side - Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
          <div className="w-full max-w-md px-4 py-12">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">{title}</h2>
              <p className="text-gray-600">{subtitle}</p>
            </div>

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
