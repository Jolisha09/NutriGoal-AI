function GoalCard({ title, description, icon, selected, onClick }) {
  return (
    <div
      onClick={onClick}
      className="card"
      style={{
        cursor: "pointer",
        border: selected
          ? "2px solid #22C55E"
          : "1px solid #E2E8F0",
        transition: "0.3s",
      }}
    >
      <div
        style={{
          fontSize: "3rem",
          marginBottom: "15px",
        }}
      >
        {icon}
      </div>

      <h2 style={{ marginBottom: "10px" }}>
        {title}
      </h2>

      <p
        style={{
          color: "#64748B",
        }}
      >
        {description}
      </p>
    </div>
  );
}

export default GoalCard;