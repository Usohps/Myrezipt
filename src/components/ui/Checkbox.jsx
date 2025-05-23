import React from "react";
import clsx from "clsx";

const Checkbox = ({
  id,
  name,
  label,
  checked,
  defaultChecked,
  onChange,
  disabled = false,
  className = "",
  labelPosition = "right", // 'left' or 'right'
  size = "md", // 'sm', 'md', 'lg'
  required = false,
  ...rest
}) => {
  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6",
  };

  const checkbox = (
    <input
      type="checkbox"
      id={id}
      name={name}
      className={clsx(
        "rounded border-gray-300 text-blue-600 focus:ring-blue-500",
        sizeClasses[size],
        disabled && "cursor-not-allowed opacity-50"
      )}
      checked={checked}
      defaultChecked={defaultChecked}
      onChange={onChange}
      disabled={disabled}
      required={required}
      {...rest}
    />
  );

  return (
    <label
      htmlFor={id}
      className={clsx(
        "inline-flex items-center gap-2 cursor-pointer",
        disabled && "cursor-not-allowed opacity-60",
        className
      )}
    >
      {labelPosition === "left" && label && (
        <span className="text-sm">{label}</span>
      )}
      {checkbox}
      {labelPosition === "right" && label && (
        <span className="text-sm">{label}</span>
      )}
    </label>
  );
};

export default Checkbox;
