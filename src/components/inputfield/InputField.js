import React from "react";
import styles from "./InputField.module.css";

const InputField = ({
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
