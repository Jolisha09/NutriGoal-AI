import Navbar from "../components/Navbar";
import { useState, useEffect } from "react";
import axios from "axios";

function MealHistory() {
  const [meals, setMeals] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    fetchMeals();
  }, []);

  const fetchMeals = async () => {
    try {
      const user = JSON.parse(
        localStorage.getItem("user")
      );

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
const deleteMeal = async (mealId) => {
  try {
    await axios.delete(
      `http://localhost:5000/api/meals/delete/${mealId}`
    );

    setMeals(
      meals.filter(
        (meal) =>
          meal._id !== mealId
      )
    );

    alert(
      "Meal Deleted Successfully 🚀"
    );

  } catch (error) {
    console.log(error);

    alert(
      "Failed to Delete Meal"
    );
  }
};
  const filteredMeals = meals.filter(
    (meal) => {
      const matchesSearch =
        meal.foodName
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchesFilter =
        filter === "All"
          ? true
          : meal.mealType === filter;

      return (
        matchesSearch &&
        matchesFilter
      );
    }
  );

  return (
    <>
      <Navbar />

      <div className="page">
        <div className="container">

          <h1 className="section-title">
            Meal History 🍽️
          </h1>

          <p
            className="section-subtitle"
            style={{
              marginBottom: "30px",
            }}
          >
            View all meals stored
            in MongoDB.
          </p>

          <div className="card">

            <input
              type="text"
              placeholder="Search Food..."
              className="input-field"
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
            />

            <select
              className="input-field"
              value={filter}
              onChange={(e) =>
                setFilter(
                  e.target.value
                )
              }
            >
              <option value="All">
                All Meals
              </option>

              <option value="Breakfast">
                Breakfast
              </option>

              <option value="Lunch">
                Lunch
              </option>

              <option value="Dinner">
                Dinner
              </option>

              <option value="Snack">
                Snack
              </option>
            </select>

          </div>

          <div
            className="grid-3"
            style={{
              marginTop: "30px",
            }}
          >
            {filteredMeals.length ===
            0 ? (
              <div className="card">
                No meals found.
              </div>
            ) : (
              filteredMeals.map(
                (meal) => (
                  <div
                    key={meal._id}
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
                      🔥 Calories:{" "}
                      {
                        meal.calories
                      }
                    </p>

                    <p>
                      💪 Protein:{" "}
                      {
                        meal.protein
                      }
                      g
                    </p>

                    <p>
                      🍚 Carbs:{" "}
                      {
                        meal.carbs
                      }
                      g
                    </p>

                    <p>
                      🥑 Fat:{" "}
                      {meal.fats}g
                    </p>
                      <button
  className="secondary-btn"
  style={{
    marginTop: "15px",
  }}
  onClick={() =>
    deleteMeal(meal._id)
  }
>
  🗑 Delete Meal
</button>
                    <p
                      style={{
                        marginTop:
                          "10px",
                        fontSize:
                          "12px",
                        color:
                          "#64748b",
                      }}
                    >
                      {new Date(
                        meal.createdAt
                      ).toLocaleDateString()}
                    </p>

                  </div>
                )
              )
            )}
          </div>

        </div>
      </div>
    </>
  );
}

export default MealHistory;