import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!formData.name || !formData.email || !formData.password) {
      setMessage("Please fill in all fields.");
      return;
    }

    fetch(`http://localhost:3001/users?email=${formData.email}`)
      .then((response) => response.json())
      .then((users) => {
        if (users.length > 0) {
          setMessage("User with this email already exists.");
          return;
        }

        fetch("http://localhost:3001/users", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData)
        })
          .then((response) => response.json())
          .then(() => {
            setMessage("Registration successful!");

            setTimeout(() => {
              navigate("/login");
            }, 800);
          });
      })
      .catch((error) => console.log("Registration error:", error));
  }

  return (
    <div>
      <h1>Register</h1>
      <p>Create your account to use the online shop.</p>

      <form className="form-card" onSubmit={handleSubmit}>
        <label>Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
        />

        <label>Password</label>
        <input
          type="password"
          name="password"
          placeholder="Enter your password"
          value={formData.password}
          onChange={handleChange}
        />

        <button className="button" type="submit">
          Register
        </button>

        {message && <p className="success-message">{message}</p>}
      </form>
    </div>
  );
}

export default Register;