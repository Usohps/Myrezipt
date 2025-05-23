import React from "react";
import LabeledInput from "../ui/LabelInput";
import Button from "../ui/Button";
import Checkbox from "../ui/Checkbox";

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
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-4xl font-medium text-gray-800">{title}</h2>
        {description && <p className="mt-2 text-gray-600">{description}</p>}
      </div>

      {toggles && toggles.length > 0 && (
        <div className="flex space-x-4">
          {toggles.map((toggle, index) => (
            <Button
              key={index}
              variant={toggle.active ? "primary" : "outline"}
              onClick={toggle.onClick}
            >
              {toggle.text}
            </Button>
          ))}
        </div>
      )}

      <form className="space-y-4">
        {inputs.map((input, index) => (
          <LabeledInput
            key={index}
            label={input.label}
            id={input.id}
            name={input.name}
            type={input.type}
            placeholder={input.placeholder}
            value={input.value}
            onChange={input.onChange}
            required={input.required}
          />
        ))}

        {(links?.remember || links?.forgot) && (
          <div className="flex items-center justify-between">
            {links.remember && (
              <Checkbox
                id="remember-me"
                name="remember-me"
                label="Remember me"
                labelPosition="right"
              />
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

        <div className="space-y-3">
          {buttons.map((button, index) => (
            <Button
              key={index}
              type={button.type}
              variant={button.variant}
              size="md"
              onClick={button.onClick}
              disabled={button.disabled}
              loading={button.loading}
              className="w-full"
            >
              {button.text}
            </Button>
          ))}
        </div>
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
            <Button
              variant="outline"
              className="w-full"
              iconLeft={
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12.545 10.239v3.821h5.445c-0.712 2.315-2.647 3.972-5.445 3.972-3.332 0-6.033-2.701-6.033-6.032s2.701-6.032 6.033-6.032c1.498 0 2.866 0.549 3.921 1.453l2.814-2.814c-1.784-1.667-4.166-2.685-6.735-2.685-5.522 0-10 4.477-10 10s4.478 10 10 10c8.396 0 10-7.524 10-10 0-0.668-0.069-1.325-0.189-1.961h-9.811z" />
                </svg>
              }
            >
              Sign Up With Google
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AuthForm;
