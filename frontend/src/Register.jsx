import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./index.css";

function Register() {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const registerUser = async () => {

    // Empty fields validation
    if (!name || !email || !password) {
      alert("All fields are required");
      return;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      alert("Please enter a valid email address");
      return;
    }

    // Password validation
    if (password.length < 4) {
      alert("Password must be at least 4 characters");
      return;
    }

    try {

      const res = await axios.post(
        "http://localhost:5000/api/auth/register",
        {
          name,
          email,
          password
        }
      );

      alert(res.data.message);

      setName("");
      setEmail("");
      setPassword("");

      navigate("/login");

    } catch (error) {

      alert("Registration Failed");
      console.log(error);

    }

  };

  return (

    <div className="container">

      <div className="form-box">

        <h2>Student Registration</h2>

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={registerUser}>
          Register
        </button>

        <div className="link">
          Already have an account?
          <Link to="/login"> Login</Link>
        </div>

      </div>

    </div>

  );
}

export default Register;