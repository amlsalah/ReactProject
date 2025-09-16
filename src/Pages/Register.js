import { useState } from "react";
import { useHistory } from "react-router-dom";
import MyTitle from "../Components/MyTitle";

function Register() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const history = useHistory();

  const [errors, setErrors] = useState({
    usernameErr: "",
    emailErr: "",
    passwordErr: "",
    confirmPasswordErr: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    if (name === "username") {
      if (value.trim().length === 0) {
        setErrors({ ...errors, usernameErr: "Username is required" });
      } else {
        setErrors({ ...errors, usernameErr: "" });
      }
    }

    if (name === "email") {
      if (value.trim().length === 0) {
        setErrors({ ...errors, emailErr: "Email is required" });
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        setErrors({ ...errors, emailErr: "Email is invalid" });
      } else {
        setErrors({ ...errors, emailErr: "" });
      }
    }

    if (name === "password") {
      if (value.trim().length === 0) {
        setErrors({ ...errors, passwordErr: "Password is required" });
      } else if (value.trim().length < 6) {
        setErrors({ ...errors, passwordErr: "6 characters at least" });
      } else {
        setErrors({ ...errors, passwordErr: "" });
      }
    }

    if (name === "confirmPassword") {
      if (value.trim().length === 0) {
        setErrors({ ...errors, confirmPasswordErr: "Confirm your password" });
      } else if (value !== formData.password) {
        setErrors({ ...errors, confirmPasswordErr: "Passwords do not match" });
      } else {
        setErrors({ ...errors, confirmPasswordErr: "" });
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !errors.usernameErr &&
      !errors.emailErr &&
      !errors.passwordErr &&
      !errors.confirmPasswordErr
    ) {
      console.log("Registered Successfully", formData);
      history.push("/login");
    }
  };

  const isDisabled =
    errors.usernameErr ||
    errors.emailErr ||
    errors.passwordErr ||
    errors.confirmPasswordErr ||
    formData.username.trim() === "" ||
    formData.email.trim() === "" ||
    formData.password.trim() === "" ||
    formData.confirmPassword.trim() === "";

  return (
    <>
      <MyTitle head="Register" />
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Username</label>
          <input
            type="text"
            className={`form-control ${errors.usernameErr && "border-danger"}`}
            value={formData.username}
            onChange={handleChange}
            name="username"
          />
          {errors.usernameErr && <p className="text-danger">{errors.usernameErr}</p>}
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="text"
            className={`form-control ${errors.emailErr && "border-danger"}`}
            value={formData.email}
            onChange={handleChange}
            name="email"
          />
          {errors.emailErr && <p className="text-danger">{errors.emailErr}</p>}
        </div>

        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            className={`form-control ${errors.passwordErr && "border-danger"}`}
            value={formData.password}
            onChange={handleChange}
            name="password"
          />
          {errors.passwordErr && <p className="text-danger">{errors.passwordErr}</p>}
        </div>

        <div className="mb-3">
          <label className="form-label">Confirm Password</label>
          <input
            type="password"
            className={`form-control ${errors.confirmPasswordErr && "border-danger"}`}
            value={formData.confirmPassword}
            onChange={handleChange}
            name="confirmPassword"
          />
          {errors.confirmPasswordErr && (
            <p className="text-danger">{errors.confirmPasswordErr}</p>
          )}
        </div>

        <button disabled={isDisabled} type="submit" className="btn btn-success">
          Register
        </button>
      </form>
    </>
  );
}

export default Register;
