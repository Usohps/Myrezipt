import React from "react";
import AuthInput from "./AuthInput";
import AuthButton from "./AuthButton";
import AuthToggle from "./AuthToggle";

const AuthForm = ({
  title = "",
  description = "",
  toggles = [],
  inputs = [],
  buttons = [],
  links = {},
  socialLogin = false,
}) => {
  return (
    <div className="space-y-6 ">
      <div className="text-center">
        <h2 className="text-4xl font-medium text-gray-800 ">{title}</h2>
        {description && <p className="mt-2 text-gray-600">{description}</p>}
      </div>

      {toggles && toggles.length > 0 && (
        <div className="flex space-x-4">
          {toggles.map((toggle, index) => (
            <AuthToggle key={index} {...toggle} />
          ))}
        </div>
      )}

      <form className="space-y-4">
        {inputs &&
          inputs.length > 0 &&
          inputs.map((input, index) => <AuthInput key={index} {...input} />)}

        {(links?.remember || links?.forgot) && (
          <div className="flex items-center justify-between">
            {links.remember && (
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label
                  htmlFor="remember-me"
                  className="ml-2 block text-sm text-gray-700"
                >
                  Remember me
                </label>
              </div>
            )}
            {links.forgot && (
              <div className="text-sm">
                <a
                  href={links.forgot.href}
                  className="font-medium text-blue-600 hover:text-blue-500"
                >
                  {links.forgot.text}
                </a>
              </div>
            )}
          </div>
        )}

        {buttons && buttons.length > 0 && (
          <div className="space-y-3">
            {buttons.map((button, index) => (
              <AuthButton key={index} {...button} />
            ))}
          </div>
        )}
      </form>

      {links?.alternate && (
        <div className="text-sm text-center">
          <span className="text-gray-600">{links.alternate.prompt} </span>
          <a
            href={links.alternate.href}
            className="font-medium text-blue-600 hover:text-blue-500"
          >
            {links.alternate.text}
          </a>
        </div>
      )}

      {socialLogin && (
        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">
                Or continue with
              </span>
            </div>
          </div>

          <div className="mt-6">
            <AuthButton
              text="Sign Up With Google"
              fullWidth
              variant="outline"
              icon={
                <svg
                  className="w-5 h-5 mr-2"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12.545 10.239v3.821h5.445c-0.712 2.315-2.647 3.972-5.445 3.972-3.332 0-6.033-2.701-6.033-6.032s2.701-6.032 6.033-6.032c1.498 0 2.866 0.549 3.921 1.453l2.814-2.814c-1.784-1.667-4.166-2.685-6.735-2.685-5.522 0-10 4.477-10 10s4.478 10 10 10c8.396 0 10-7.524 10-10 0-0.668-0.069-1.325-0.189-1.961h-9.811z" />
                </svg>
              }
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default AuthForm;
