import { useState } from "react";
import Navbar from "../components/Navbar";
import GoalCard from "../components/GoalCard";
import { useNavigate } from "react-router-dom";
import axios from "axios";
function SetupGoal() {
  const [goal, setGoal] = useState("");

  const navigate = useNavigate();

const handleContinue = async () => {
  if (!goal) {
    alert("Please select a goal");
    return;
  }

  try {
    const user = JSON.parse(
      localStorage.getItem("user")
    );

    await axios.put(
      `http://localhost:5000/api/auth/goal/${user.id || user._id}`,
      { goal }
    );
    user.goal = goal;

localStorage.setItem(
  "user",
  JSON.stringify(user)
);
    localStorage.setItem("goal", goal);

    alert("Goal Saved 🚀");

    navigate("/dashboard");

  } catch (error) {
    console.log(error);

    alert("Failed to save goal");
  }
};

  return (
    <>
      <Navbar />

      <div className="page">
        <div className="container">

          <h1
            className="section-title"
            style={{
              textAlign: "center",
              marginBottom: "10px",
            }}
          >
            Choose Your Goal
          </h1>

          <p
            className="section-subtitle"
            style={{
              textAlign: "center",
              marginBottom: "40px",
            }}
          >
            Select your primary fitness objective.
          </p>

          <div className="grid-2">

            <GoalCard
              icon="🏃"
              title="Weight Loss"
              description="Burn fat and stay healthy."
              selected={goal === "Weight Loss"}
              onClick={() => setGoal("Weight Loss")}
            />

            <GoalCard
              icon="💪"
              title="Muscle Building"
              description="Gain lean muscle mass."
              selected={goal === "Muscle Building"}
              onClick={() => setGoal("Muscle Building")}
            />

            <GoalCard
              icon="⚖️"
              title="Weight Gain"
              description="Increase weight in a healthy way."
              selected={goal === "Weight Gain"}
              onClick={() => setGoal("Weight Gain")}
            />

            <GoalCard
              icon="🎯"
              title="Maintenance"
              description="Maintain your current physique."
              selected={goal === "Maintenance"}
              onClick={() => setGoal("Maintenance")}
            />

          </div>

          <div
            style={{
              textAlign: "center",
              marginTop: "40px",
            }}
          >
            <button
              className="primary-btn"
              onClick={handleContinue}
            >
              Continue
            </button>
          </div>

        </div>
      </div>
    </>
  );
}

export default SetupGoal;