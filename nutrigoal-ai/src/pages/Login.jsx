import Navbar from "../components/Navbar";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      alert(
        "Please fill all fields"
      );
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      localStorage.setItem(
        "token",
        data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );

      alert(
        "Login Successful 🚀"
      );

      navigate("/");
    } catch (error) {
      console.log(error);

      alert(
        "Server Error. Try Again."
      );
    }
  };

  return (
    <>
      <Navbar />

      <div className="page">
        <div
          className="container"
          style={{
            maxWidth: "600px",
          }}
        >
          <div className="card">
            <h1
              className="section-title"
              style={{
                textAlign: "center",
                marginBottom: "10px",
              }}
            >
              Welcome Back
            </h1>

            <p
              className="section-subtitle"
              style={{
                textAlign: "center",
                marginBottom: "30px",
              }}
            >
              Login to continue your
              nutrition journey.
            </p>

            <input
              type="email"
              placeholder="Email Address"
              className="input-field"
              value={email}
              onChange={(e) =>
                setEmail(
                  e.target.value
                )
              }
            />

            <input
              type="password"
              placeholder="Password"
              className="input-field"
              value={password}
              onChange={(e) =>
                setPassword(
                  e.target.value
                )
              }
            />

            <button
              className="primary-btn"
              style={{
                width: "100%",
                marginTop: "20px",
              }}
              onClick={handleLogin}
            >
              Login
            </button>

            <p
              style={{
                textAlign: "center",
                marginTop: "20px",
              }}
            >
              Don't have an account?{" "}
              <Link
                to="/register"
                className="text-blue"
              >
                Register
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;