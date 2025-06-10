import React from "react";
import LabeledInput from "../ui/LabelInput";
import Button from "../ui/Button";
import Checkbox from "../ui/Checkbox";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";

const AuthForm = ({
  title = "",
  description = "",
  toggles = [],
  inputs = [],
  buttons = [],
  links = {},
  socialLogin = false,
}) => {
  const navigate = useNavigate();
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
          {/* Google Sign Up */}
          <div className="mt-6 w-full flex justify-center">
            <GoogleLogin
              onSuccess={(credentialResponse) => {
                const decodedResponse = jwtDecode(
                  credentialResponse.credential
                );
                // console.log("Login Success:", decodedResponse);
                // console.log(credentialResponse);
                navigate("/dashboard");
              }}
              onError={() => {
                console.log("Login Failed");
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default AuthForm;
