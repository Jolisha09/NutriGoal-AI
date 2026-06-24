function MealCard({
  food,
  quantity,
  calories,
  protein,
  carbs,
  fat,
  mealType,
}) {
  return (
    <div className="card">
      <h3>{food}</h3>

      <p>🍽 Meal: {mealType}</p>

      <p>⚖ Quantity: {quantity}g</p>

      <hr style={{ margin: "10px 0" }} />

      <p>🔥 Calories: {calories}</p>

      <p>💪 Protein: {protein}g</p>

      <p>🍚 Carbs: {carbs}g</p>

      <p>🥑 Fat: {fat}g</p>
    </div>
  );
}

export default MealCard;