import React from "react";
import InputField from "../inputfield/InputField";
import styles from "./UserForm.module.css";

const UserForm = () => {
  //username, email

  const [formData, setFormData] = React.useState({
    username: "",
    email: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // console.log(formData);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className={styles.formContainer}>
      <h2 className={styles.title}>User Information</h2>
      <div>
        <InputField
          label="Username"
          placeHolder="Enter your username"
          type="text"
          name="username"
          value={formData.username}
          onChange={handleChange}
        />
        <InputField
          label="Email"
          placeHolder="Enter your email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />
      </div>
      <button className={styles.button} type="submit">
        Submit
      </button>
    </form>
  );
};

export default UserForm;
