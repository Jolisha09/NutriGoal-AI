import Navbar from "../components/Navbar";
import SuggestionCard from "../components/SuggestionCard";
import axios from "axios";
import { useEffect, useState } from "react";

function Dashboard() {
const user =
JSON.parse(
localStorage.getItem("user")
) || {};

const goal =
user.goal ||
localStorage.getItem("goal");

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

  console.log(
    "Meals:",
    response.data
  );

  setMeals(response.data);

} catch (error) {
  console.log(error);
}

};

const totalCalories =
meals.reduce(
(sum, meal) =>
sum +
Number(meal.calories),
0
);

const totalProtein =
meals.reduce(
(sum, meal) =>
sum +
Number(meal.protein),
0
);

const totalCarbs =
meals.reduce(
(sum, meal) =>
sum +
Number(meal.carbs),
0
);

const totalFat =
meals.reduce(
(sum, meal) =>
sum +
Number(meal.fats),
0
);

return (
<>
<Navbar />

  <div className="page">
    <div className="container">

      <h3 className="section-title">
        Welcome Back,
        {" "}
        {user.name}
        👋
      </h3>

      <div
        className="section-subtitle"
        style={{
          marginBottom:
            "30px",
        }}
      >
        Goal Selected:
        <strong>
          {" "}
          {goal ||
            "Not Selected"}
        </strong>

        <p
          style={{
            marginTop:
              "15px",
            color:
              "#64748b",
          }}
        >
          Small daily
          improvements lead
          to remarkable
          long-term results.
          🚀
        </p>
      </div>

      {/* Stats */}

      <div className="grid-3">

        <div className="card">
          <h3>
            🎯 Current Goal
          </h3>

          <h2 className="text-green">
            {goal ||
              "Not Selected"}
          </h2>
        </div>

        <div className="card">
          <h3>
            🍽 Meals Logged
          </h3>

          <h2 className="text-blue">
            {meals.length}
          </h2>
        </div>

        <div className="card">
          <h3>
            🔥 Calories
            Consumed
          </h3>

          <h2>
            {totalCalories.toFixed(
              1
            )}
          </h2>
        </div>

      </div>

      {/* Quick Actions */}

      <div
        style={{
          marginTop:
            "40px",
        }}
      >
        <h2
          style={{
            marginBottom:
              "20px",
          }}
        >
          Quick Actions
        </h2>

        <div
          style={{
            display:
              "flex",
            gap: "15px",
            flexWrap:
              "wrap",
          }}
        >
          <a href="/addmeal">
            <button className="primary-btn">
              ➕ Add Meal
            </button>
          </a>

          <a href="/mealhistory">
            <button className="primary-btn">
              📜 Meal
              History
            </button>
          </a>

          <a href="/progress">
            <button className="primary-btn">
              📈 Progress
            </button>
          </a>

          <a href="/profile">
            <button className="primary-btn">
              👤 Profile
            </button>
          </a>
        </div>
      </div>

      {/* Recent Meals */}

      <div
        style={{
          marginTop:
            "50px",
        }}
      >
        <h2
          style={{
            marginBottom:
              "20px",
          }}
        >
          Recent Meals
        </h2>

        {meals.length ===
        0 ? (
          <div className="card">
            No meals added
            yet.
          </div>
        ) : (
          <div className="grid-3">

            {meals
              .slice(-3)
              .reverse()
              .map(
                (
                  meal
                ) => (
                  <div
                    key={
                      meal._id
                    }
                    className="card"
                  >
                    <h3>
                      {
                        meal.foodName
                      }
                    </h3>

                    <p>
                      🍽{" "}
                      {
                        meal.mealType
                      }
                    </p>

                    <hr
                      style={{
                        margin:
                          "10px 0",
                      }}
                    />

                    <p>
                      🔥{" "}
                      {
                        meal.calories
                      }{" "}
                      Calories
                    </p>

                    <p>
                      💪{" "}
                      {
                        meal.protein
                      }
                      g
                      Protein
                    </p>

                    <p>
                      📅{" "}
                      {new Date(
                        meal.createdAt
                      ).toLocaleDateString()}
                    </p>
                  </div>
                )
              )}

          </div>
        )}
      </div>

      {/* Summary */}

      <div
        className="card"
        style={{
          marginTop:
            "40px",
        }}
      >
        <h2>
          Today's
          Summary 📊
        </h2>

        <p
          style={{
            marginTop:
              "15px",
          }}
        >
          You've
          consumed{" "}
          {totalCalories.toFixed(
            1
          )}{" "}
          calories and{" "}
          {totalProtein.toFixed(
            1
          )}
          g protein
          today.
        </p>
      </div>

      {/* AI Suggestions */}

      <div
        style={{
          marginTop:
            "50px",
        }}
      >
        <h2
          style={{
            marginBottom:
              "20px",
          }}
        >
          Smart
          Suggestions
        </h2>

        <SuggestionCard
          calories={
            totalCalories
          }
          protein={
            totalProtein
          }
          carbs={
            totalCarbs
          }
          fat={totalFat}
          goal={goal}
        />
      </div>

    </div>
  </div>
</>

);
}

export default Dashboard;