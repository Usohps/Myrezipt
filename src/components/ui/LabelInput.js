import React from 'react';
import InputField from './InputField'; // Your custom input component

const LabeledInput = ({
  type = 'text',
  label = '',
  title = '',
  id,
  name,
  placeholder,
  required = false,
  readOnly = false,
  labelClass = '',
  value,
  onChange,
}) => {
  const inputId = id || title;
  const inputName = name || title;

  return (
    <div className="flex flex-col gap-1">
      <label
        htmlFor={inputId}
        className={`w-fit cursor-pointer text-xs text-BluishGrey sm:text-sm ${labelClass}`}
      >
        {label || title}
      </label>

      <InputField
        type={type}
        name={inputName}
        id={inputId}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        readOnly={readOnly}
      />
    </div>
  );
};

export default LabeledInput;
