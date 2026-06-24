function SuggestionCard({
  calories,
  protein,
  carbs,
  fat,
  goal,
}) {
  let title = "NutriGoal AI Coach 🤖";
  let message = "";
  let suggestions = [];

  if (goal === "Muscle Building") {
    const remainingProtein =
      Math.max(0, 150 - protein);

    if (remainingProtein > 0) {
      message = `You need approximately ${remainingProtein.toFixed(
        1
      )}g more protein today.`;

      suggestions = [
        "🍗 Chicken Breast",
        "🥚 Eggs",
        "🧀 Paneer",
        "🥛 Milk",
        "🐟 Fish",
      ];
    } else {
      message =
        "Excellent! You've reached your protein goal.";

      suggestions = [
        "🥗 Add Vegetables",
        "💧 Drink More Water",
        "😴 Prioritize Recovery",
      ];
    }
  }

  else if (goal === "Weight Loss") {
    const extraCalories =
      calories - 2000;

    if (extraCalories > 0) {
      message = `Reduce approximately ${extraCalories.toFixed(
        1
      )} kcal to stay on track.`;
    } else {
      message =
        "Great progress! Your calorie intake looks controlled.";
    }

    suggestions = [
      "🥗 More Vegetables",
      "🚶 Walk 30 Minutes",
      "🥤 Avoid Sugary Drinks",
      "🍎 Choose Fruits",
    ];
  }

  else if (goal === "Weight Gain") {
    const neededCalories =
      Math.max(0, 3000 - calories);

    message = `Consume approximately ${neededCalories.toFixed(
      1
    )} more kcal today.`;

    suggestions = [
      "🥜 Peanut Butter",
      "🥛 Whole Milk",
      "🍚 Rice",
      "🍌 Banana Shake",
      "🥔 Potatoes",
    ];
  }

  else {
    message =
      "Maintain a balanced nutrition profile and stay active.";

    suggestions = [
      "🥗 Balanced Diet",
      "💧 Stay Hydrated",
      "🏃 Stay Active",
      "🍎 Eat Whole Foods",
    ];
  }

  return (
    <div className="card">
      <h3
        className="text-green"
        style={{
          marginBottom: "15px",
        }}
      >
        {title}
      </h3>

      <p>
        <strong>Current Intake</strong>
      </p>

      <ul
        style={{
          marginTop: "10px",
          paddingLeft: "20px",
        }}
      >
        <li>
          🔥 Calories:{" "}
          {calories.toFixed(1)}
        </li>

        <li>
          💪 Protein:{" "}
          {protein.toFixed(1)}g
        </li>

        <li>
          🍚 Carbs:{" "}
          {carbs.toFixed(1)}g
        </li>

        <li>
          🥑 Fat:{" "}
          {fat.toFixed(1)}g
        </li>
      </ul>

      <hr
        style={{
          margin: "15px 0",
        }}
      />

      <p>
        <strong>AI Insight</strong>
      </p>

      <p
        style={{
          marginTop: "10px",
          color: "#64748b",
        }}
      >
        {message}
      </p>

      <hr
        style={{
          margin: "15px 0",
        }}
      />

      <p>
        <strong>Recommended Foods</strong>
      </p>

      <ul
        style={{
          marginTop: "10px",
          paddingLeft: "20px",
        }}
      >
        {suggestions.map(
          (item, index) => (
            <li key={index}>
              {item}
            </li>
          )
        )}
      </ul>
    </div>
  );
}

export default SuggestionCard;