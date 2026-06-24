import Navbar from "../components/Navbar";
import ProgressBar from "../components/ProgressBar";
import axios from "axios";
import { useState, useEffect } from "react";

function Progress() {
  const user =
    JSON.parse(
      localStorage.getItem("user")
    ) || {};

  const goal =
    user.goal ||
    localStorage.getItem("goal") ||
    "Not Selected";

  const [meals, setMeals] =
    useState([]);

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

      setMeals(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  const totalCalories = meals.reduce(
    (sum, meal) =>
      sum + Number(meal.calories),
    0
  );

  const totalProtein = meals.reduce(
    (sum, meal) =>
      sum + Number(meal.protein),
    0
  );

  const totalCarbs = meals.reduce(
    (sum, meal) =>
      sum + Number(meal.carbs),
    0
  );

  const totalFat = meals.reduce(
    (sum, meal) =>
      sum + Number(meal.fats),
    0
  );

  const caloriePercentage = (
    (totalCalories / 2500) *
    100
  ).toFixed(1);

  const proteinPercentage = (
    (totalProtein / 150) *
    100
  ).toFixed(1);

  const carbsPercentage = (
    (totalCarbs / 250) *
    100
  ).toFixed(1);

  const fatPercentage = (
    (totalFat / 70) *
    100
  ).toFixed(1);

  return (
    <>
      <Navbar />

      <div className="page">
        <div className="container">

          <h1
            className="section-title"
            style={{
              marginBottom: "10px",
            }}
          >
            Progress Tracker 📈
          </h1>

          <p
            className="section-subtitle"
            style={{
              marginBottom: "30px",
            }}
          >
            Goal:
            <strong> {goal}</strong>
          </p>

          <div className="grid-4">

            <div className="card">
              <h3>🔥 Calories</h3>

              <h2 className="text-green">
                {totalCalories.toFixed(1)}
              </h2>

              <p>
                {caloriePercentage}% Completed
              </p>
            </div>

            <div className="card">
              <h3>💪 Protein</h3>

              <h2 className="text-blue">
                {totalProtein.toFixed(1)}g
              </h2>

              <p>
                {proteinPercentage}% Completed
              </p>
            </div>

            <div className="card">
              <h3>🍚 Carbs</h3>

              <h2>
                {totalCarbs.toFixed(1)}g
              </h2>

              <p>
                {carbsPercentage}% Completed
              </p>
            </div>

            <div className="card">
              <h3>🥑 Fat</h3>

              <h2>
                {totalFat.toFixed(1)}g
              </h2>

              <p>
                {fatPercentage}% Completed
              </p>
            </div>

          </div>

          <div
            className="card"
            style={{
              marginTop: "40px",
            }}
          >
            <h2
              style={{
                marginBottom: "20px",
              }}
            >
              Daily Goal Progress
            </h2>

            <ProgressBar
              title="Calories"
              current={totalCalories}
              target={2500}
            />

            <ProgressBar
              title="Protein"
              current={totalProtein}
              target={150}
            />

            <ProgressBar
              title="Carbohydrates"
              current={totalCarbs}
              target={250}
            />

            <ProgressBar
              title="Fat"
              current={totalFat}
              target={70}
            />
          </div>

          <div
            style={{
              marginTop: "40px",
            }}
          >
            <h2
              style={{
                marginBottom: "20px",
              }}
            >
              Achievements 🏆
            </h2>

            <div className="grid-3">

              {totalCalories > 500 && (
                <div className="card">
                  <h3>🥉 Beginner Tracker</h3>
                  <p>
                    Logged more than
                    500 calories.
                  </p>
                </div>
              )}

              {totalProtein > 100 && (
                <div className="card">
                  <h3>🥈 Protein Hero</h3>
                  <p>
                    Consumed more than
                    100g protein.
                  </p>
                </div>
              )}

              {totalCalories > 2000 &&
                totalProtein > 120 && (
                  <div className="card">
                    <h3>
                      🥇 Nutrition Master
                    </h3>

                    <p>
                      Excellent daily
                      nutrition intake.
                    </p>
                  </div>
                )}

            </div>
          </div>

          <div
            className="card"
            style={{
              marginTop: "40px",
            }}
          >
            <h2
              className="text-green"
              style={{
                marginBottom: "15px",
              }}
            >
              Keep Going 🚀
            </h2>

            <p>
              Every healthy choice
              brings you closer to your
              goal. Stay consistent,
              track your meals, and
              trust the process.
            </p>
          </div>

        </div>
      </div>
    </>
  );
}

export default Progress;