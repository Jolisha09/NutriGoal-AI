import hero from "../assets/hero.png";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
function Hero() {
  const user =
    JSON.parse(localStorage.getItem("user")) || {};

  const [mealCount, setMealCount] = useState(0);

useEffect(() => {
  fetchMeals();
}, []);

const fetchMeals = async () => {
  try {
    const userId =
      user.id || user._id;

    const response =
      await axios.get(
        `http://localhost:5000/api/meals/user/${userId}`
      );

    setMealCount(
      response.data.length
    );

  } catch (error) {
    console.log(error);
  }
};

  const goal =
  user.goal || localStorage.getItem("goal");

  return (
    <section
      style={{
        minHeight: "85vh",
        display: "flex",
        alignItems: "center",
      }}
    >
      <div className="container">
        <div className="grid-2">

          {/* LEFT */}

          <div>

            <span
              style={{
                background: "#dcfce7",
                color: "#16a34a",
                padding: "8px 16px",
                borderRadius: "30px",
                fontWeight: "600",
                display: "inline-block",
                marginBottom: "20px",
              }}
            >
              🚀 AI Powered Nutrition Tracking
            </span>

            <h3 className="section-title">
              {user?.name
                ? `Welcome Back, ${user.name} 👋`
                : "Fuel Your Body. Transform Your Life."}
            </h3>

            <p
              className="section-subtitle"
              style={{
                maxWidth: "600px",
              }}
            >
              Track meals, monitor nutrition,
              analyze calories, and achieve your
              fitness goals with intelligent
              insights powered by NutriGoal AI.
            </p>

            <div
              style={{
                display: "flex",
                gap: "15px",
                marginTop: "30px",
                flexWrap: "wrap",
              }}
            >
              <Link to="/goal">
                <button className="primary-btn">
                  Get Started 🚀
                </button>
              </Link>

              <Link to="/dashboard">
                <button className="secondary-btn">
                  Explore Dashboard
                </button>
              </Link>
            </div>

            {/* Stats */}

            <div
              style={{
                display: "flex",
                gap: "40px",
                marginTop: "45px",
                flexWrap: "wrap",
              }}
            >
              <div>
                <h2 className="text-green">
                  {mealCount}
                </h2>

                <p>Meals Logged</p>
              </div>

              <div>
                <h2 className="text-blue">
                  {goal ? goal : "None"}
                </h2>

                <p>Active Goal</p>
              </div>

              <div>
                <h2>AI</h2>

                <p>Nutrition Insights</p>
              </div>
            </div>

          </div>

          {/* RIGHT */}

          <div className="center">
            <img
              src={hero}
              alt="NutriGoal AI"
              style={{
                width: "100%",
                maxWidth: "550px",
                objectFit: "contain",
              }}
            />
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;