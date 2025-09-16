import { useState } from "react";
import { useHistory } from "react-router-dom";
import MyTitle from "../Components/MyTitle";

function Login() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const history = useHistory();

  const [errors, setErrors] = useState({
    nameErr: "",
    emailErr: "",
  });

  const handleForm = (e) => {
    const { name: fieldName, value } = e.target;

    if (fieldName === "username") {
      setName(value);

      if (value.trim().length === 0) {
        setErrors({ ...errors, nameErr: "Name is required" });
      } else if (value.trim().length < 3) {
        setErrors({ ...errors, nameErr: "3 characters at Least" });
      } else {
        setErrors({ ...errors, nameErr: "" });
      }
    }

    if (fieldName === "email") {
      setEmail(value);

      if (value.trim().length === 0) {
        setErrors({ ...errors, emailErr: "Email is required" });
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        setErrors({ ...errors, emailErr: "Email is invalid" });
      } else {
        setErrors({ ...errors, emailErr: "" });
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!errors.nameErr && !errors.emailErr) {
      console.log("Form Submitted:", { name, email });
      history.push("/"); 
    }
  };

  const isDisabled =
    errors.nameErr || errors.emailErr || name.trim() === "" || email.trim() === "";

  return (
    <>
      <MyTitle head="Login" />
      <form onSubmit={handleSubmit}>
        {/* Username */}
        <div className="mb-3">
          <label htmlFor="username" className="form-label">
            Username
          </label>
          <input
            type="text"
            id="username"
            className={`form-control ${errors.nameErr && "border-danger"}`}
            value={name}
            onChange={handleForm}
            name="username"
          />
          {errors.nameErr && <p className="text-danger">{errors.nameErr}</p>}
        </div>

        {/* Email */}
        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Email
          </label>
          <input
            type="text"
            id="email"
            className={`form-control ${errors.emailErr && "border-danger"}`}
            value={email}
            onChange={handleForm}
            name="email"
          />
          {errors.emailErr && <p className="text-danger">{errors.emailErr}</p>}
        </div>

        <button disabled={isDisabled} type="submit" className="btn btn-primary">
          Login
        </button>
      </form>
    </>
  );
}

export default Login;
