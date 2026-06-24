import { useState } from "react";
import Navbar from "../components/Navbar";
import MealCard from "../components/MealCard";
import axios from "axios";

function AddMeal() {
  const [food, setFood] = useState("");
  const [quantity, setQuantity] = useState("");
  const [mealType, setMealType] = useState("");
  const [meals, setMeals] = useState([]);

  const foodDatabase = {
    "chicken breast": {
      calories: 165,
      protein: 31,
      carbs: 0,
      fat: 3.6,
    },

    rice: {
      calories: 130,
      protein: 2.7,
      carbs: 28,
      fat: 0.3,
    },

    egg: {
      calories: 78,
      protein: 6,
      carbs: 0.6,
      fat: 5,
    },

    banana: {
      calories: 89,
      protein: 1.1,
      carbs: 23,
      fat: 0.3,
    },

    apple: {
      calories: 52,
      protein: 0.3,
      carbs: 14,
      fat: 0.2,
    },

    milk: {
      calories: 42,
      protein: 3.4,
      carbs: 5,
      fat: 1,
    },

    paneer: {
      calories: 265,
      protein: 18,
      carbs: 3,
      fat: 20,
    },

    oats: {
      calories: 389,
      protein: 17,
      carbs: 66,
      fat: 7,
    },
  };

  const addMeal = async () => {
    if (!food || !quantity || !mealType) {
      alert("Please fill all fields");
      return;
    }

    const user = JSON.parse(
      localStorage.getItem("user")
    );

    if (!user) {
      alert("Please Login First");
      return;
    }

    const foodInfo =
      foodDatabase[food.toLowerCase()];

    let calories,
      protein,
      carbs,
      fat;

    if (!foodInfo) {
      calories = 250;
      protein = 15;
      carbs = 30;
      fat = 10;
    } else {
      const multiplier =
        Number(quantity) / 100;

      calories = Number(
        (
          foodInfo.calories *
          multiplier
        ).toFixed(1)
      );

      protein = Number(
        (
          foodInfo.protein *
          multiplier
        ).toFixed(1)
      );

      carbs = Number(
        (
          foodInfo.carbs *
          multiplier
        ).toFixed(1)
      );

      fat = Number(
        (
          foodInfo.fat *
          multiplier
        ).toFixed(1)
      );
    }

    try {
      const response =
        await axios.post(
          "http://localhost:5000/api/meals/add",
          {
            userId:
              user.id || user._id,
            foodName: food,
            calories,
            protein,
            carbs,
            fats: fat,
            mealType,
          }
        );

      const newMeal = {
        food,
        quantity,
        mealType,
        calories,
        protein,
        carbs,
        fat,
      };

      setMeals([
        ...meals,
        newMeal,
      ]);

      alert(
        "Meal Added Successfully 🚀"
      );

      setFood("");
      setQuantity("");
      setMealType("");

    } catch (error) {
      console.log(error);

      alert(
        "Failed to add meal"
      );
    }
  };

  const clearMeals = () => {
    setMeals([]);
  };

  return (
    <>
      <Navbar />

      <div className="page">
        <div className="container">

          <h1 className="section-title">
            Add Meal
          </h1>

          <p className="section-subtitle">
            Enter food details and
            save them to NutriGoal AI.
          </p>

          <div
            className="card"
            style={{
              marginTop: "30px",
            }}
          >
            <input
              type="text"
              placeholder="Food Name"
              className="input-field"
              value={food}
              onChange={(e) =>
                setFood(
                  e.target.value
                )
              }
            />

            <input
              type="number"
              placeholder="Quantity in grams"
              className="input-field"
              value={quantity}
              onChange={(e) =>
                setQuantity(
                  e.target.value
                )
              }
            />

            <select
              className="input-field"
              value={mealType}
              onChange={(e) =>
                setMealType(
                  e.target.value
                )
              }
            >
              <option value="">
                Select Meal Type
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

            <div
              style={{
                marginTop: "20px",
                display: "flex",
                gap: "10px",
              }}
            >
              <button
                className="primary-btn"
                onClick={addMeal}
              >
                Add Meal
              </button>

              <button
                className="secondary-btn"
                onClick={clearMeals}
              >
                Clear
              </button>
            </div>
          </div>

          <div
            className="grid-3"
            style={{
              marginTop: "40px",
            }}
          >
            {meals.map(
              (meal, index) => (
                <MealCard
                  key={index}
                  food={meal.food}
                  quantity={
                    meal.quantity
                  }
                  calories={
                    meal.calories
                  }
                  protein={
                    meal.protein
                  }
                  carbs={meal.carbs}
                  fat={meal.fat}
                  mealType={
                    meal.mealType
                  }
                />
              )
            )}
          </div>

        </div>
      </div>
    </>
  );
}

export default AddMeal;