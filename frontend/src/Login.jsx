import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./index.css";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginUser = async () => {

    // basic validation
    if (!email || !password) {
      alert("Enter email and password");
      return;
    }

    try {

      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password
        }
      );

      console.log("LOGIN RESPONSE:", res.data);

      // check backend response
      if (res.data && res.data.message === "Login Success") {

        // save student name
        localStorage.setItem("studentName", res.data.name);

        alert("Login Successful");

        // go to courses (if you use courses)
        navigate("/courses");
      }
      else {
        alert(res.data.message || "Login Failed");
      }

    } catch (error) {
      console.log("LOGIN ERROR:", error);
      alert("Login Failed - Server Error");
    }

  };

  return (
    <div className="container">

      <div className="form-box">

        <h2>Student Login</h2>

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

        <button onClick={loginUser}>
          Login
        </button>

        <div className="link">
          Don't have an account?
          <Link to="/"> Register</Link>
        </div>

      </div>

    </div>
  );
}

export default Login;