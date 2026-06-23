import React from "react";
import InputField from "../inputfield/InputField";
import styles from "./UserForm.module.css";

interface FormData {
  username: string;
  email: string;
}

interface FormErrors {
  username?: string;
  email?: string;
}

const UserForm: React.FC = () => {
  const [formData, setFormData] = React.useState<FormData>({
    username: "",
    email: "",
  });

  const [errors, setErrors] = React.useState<FormErrors>({});

  const validateForm = (): FormErrors => {
    const newErrors: FormErrors = {};

    if (!formData.username.trim()) {
      newErrors.username = "Username is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});

    console.log("Form Submitted", formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));

    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: "",
    }));
  };

  return (
    <form onSubmit={handleSubmit} className={styles.formContainer}>
      <h2 className={styles.title}>User Information</h2>

      <InputField
        label="Username"
        placeHolder="Enter your username"
        type="text"
        name="username"
        value={formData.username}
        onChange={handleChange}
        error={errors.username}
      />

      <InputField
        label="Email"
        placeHolder="Enter your email"
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        error={errors.email}
      />

      <button className={styles.button} type="submit">
        Submit
      </button>
    </form>
  );
};

export default UserForm;
