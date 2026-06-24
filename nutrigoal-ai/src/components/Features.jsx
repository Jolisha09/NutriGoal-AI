function Features() {
  return (
    <section
      style={{
        padding: "80px 0",
      }}
    >
      <div className="container">

        <h2
          className="section-title"
          style={{
            textAlign: "center",
            fontSize: "2.5rem",
            marginBottom: "50px",
          }}
        >
          Why Choose NutriGoal AI?
        </h2>

        <div className="grid-4">

          <div className="card">
            <h3>🍽 Meal Tracking</h3>
            <p>
              Log and manage your daily meals.
            </p>
          </div>

          <div className="card">
            <h3>🔥 Nutrition Analysis</h3>
            <p>
              Track calories, protein, carbs
              and fats.
            </p>
          </div>

          <div className="card">
            <h3>🎯 Goal Tracking</h3>
            <p>
              Weight loss, gain and muscle
              building goals.
            </p>
          </div>

          <div className="card">
            <h3>📈 Progress Insights</h3>
            <p>
              Monitor your nutrition journey.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Features;