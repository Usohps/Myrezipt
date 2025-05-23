import React from "react";

const InputField = ({
  type,
  id,
  name,
  placeholder,
  value,
  onChange,
  required,
  readOnly,
}) => {
  return (
    <input
      type={type}
      id={id}
      name={name}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      required={required}
      readOnly={readOnly}
      className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  );
};

export default InputField;
