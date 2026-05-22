import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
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

    if (!formData.email || !formData.password) {
      setMessage("Please fill in all fields.");
      return;
    }

    fetch(
      `http://localhost:3001/users?email=${formData.email}&password=${formData.password}`
    )
      .then((response) => response.json())
      .then((users) => {
        if (users.length === 0) {
          setMessage("Invalid email or password.");
          return;
        }

        localStorage.setItem("currentUser", JSON.stringify(users[0]));
        setMessage("Login successful!");

        setTimeout(() => {
          navigate("/");
          window.location.reload();
        }, 500);
      })
      .catch((error) => console.log("Login error:", error));
  }

  return (
    <div>
      <h1>Login</h1>
      <p>Log in to your account.</p>

      <form className="form-card" onSubmit={handleSubmit}>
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
          Login
        </button>

        {message && <p className="success-message">{message}</p>}
      </form>
    </div>
  );
}

export default Login;