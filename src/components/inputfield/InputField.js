import React from "react";
import styles from "./InputField.module.css";

const InputField = (props) => {
  const { label, placeHolder, type, name, value, onChange } = props;
  return (
    <div className={styles.wrapper}>
      <label className={styles.label}>{label}</label>
      <input
        className={styles.input}
        type={type}
        placeholder={placeHolder}
        name={name}
        value={value}
        onChange={onChange}
      />
    </div>
  );
};

export default InputField;
