import { useState } from "react";
import Navbar from "../components/Navbar";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] =
    useState("");
  const [age, setAge] = useState("");
  const [height, setHeight] =
    useState("");
  const [weight, setWeight] =
    useState("");

  const handleRegister = async () => {
    if (
      !name ||
      !email ||
      !password
    ) {
      alert(
        "Please fill all required fields"
      );
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            password,
            age,
            height,
            weight,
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
        "user",
        JSON.stringify(data)
      );

      alert(
        "Registration Successful 🚀"
      );

      navigate("/login");
    } catch (error) {
      console.error(error);

      alert(
        "Server Error. Please try again."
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
            maxWidth: "700px",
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
              Create Your Account
            </h1>

            <p
              className="section-subtitle"
              style={{
                textAlign: "center",
                marginBottom: "30px",
              }}
            >
              Start tracking your nutrition
              and achieve your fitness goals.
            </p>

            <input
              type="text"
              placeholder="Full Name"
              className="input-field"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
            />

            <input
              type="email"
              placeholder="Email Address"
              className="input-field"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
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

            <input
              type="number"
              placeholder="Age"
              className="input-field"
              value={age}
              onChange={(e) =>
                setAge(e.target.value)
              }
            />

            <input
              type="number"
              placeholder="Height (cm)"
              className="input-field"
              value={height}
              onChange={(e) =>
                setHeight(
                  e.target.value
                )
              }
            />

            <input
              type="number"
              placeholder="Weight (kg)"
              className="input-field"
              value={weight}
              onChange={(e) =>
                setWeight(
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
              onClick={handleRegister}
            >
              Create Account
            </button>

            <p
              style={{
                textAlign: "center",
                marginTop: "20px",
              }}
            >
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-blue"
              >
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Register;