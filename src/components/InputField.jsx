
import React from 'react';

const InputField = ({ label, type, name, value, onChange, required,placeholder, ...props }) => {
  return (
    <fieldset className="form-group input-fieldset">
      <legend>
        {label}
        {required && <span className="required-star">*</span>}
      </legend>
      <input
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        {...props}
      />
    </fieldset>
  );
};

export default InputField;
