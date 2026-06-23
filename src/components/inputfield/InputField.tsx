import React from "react";
import styles from "./InputField.module.css";

interface InputFieldProps {
  label: string;
  placeHolder: string;
  type: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
}

const InputField: React.FC<InputFieldProps> = ({
  label,
  placeHolder,
  type,
  name,
  value,
  onChange,
  error,
}) => {
  return (
    <div className={styles.wrapper}>
      <label className={styles.label}>{label}</label>

      <input
        className={`${styles.input} ${error ? styles.inputError : ""}`}
        type={type}
        placeholder={placeHolder}
        name={name}
        value={value}
        onChange={onChange}
      />

      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
};

export default InputField;
