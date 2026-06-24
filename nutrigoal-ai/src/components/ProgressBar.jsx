function ProgressBar({ title, current, target }) {

  const percentage =
    (current / target) * 100;

  return (
    <div
      style={{
        marginBottom: "25px"
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "8px"
        }}
      >
        <span>{title}</span>
        <span>
          {current} / {target}
        </span>
      </div>

      <div
        style={{
          width: "100%",
          height: "12px",
          background: "#E2E8F0",
          borderRadius: "20px"
        }}
      >
        <div
          style={{
            width: `${percentage}%`,
            height: "100%",
            background: "#22C55E",
            borderRadius: "20px"
          }}
        />
      </div>
    </div>
  );
}

export default ProgressBar;