import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  localStorage.removeItem("goal");
  localStorage.removeItem("meals");

  window.location.href = "/login";
};

  return (
    <nav className="navbar">
      <div className="container navbar-container">

        <h2 className="logo">
          Nutri<span>Goal</span> AI
        </h2>

        <div className="nav-links">

          <Link to="/">Home</Link>

          {!user && (
            <>
              <Link to="/goal">
                Goals
              </Link>

              <Link to="/login">
                Login
              </Link>

              <Link to="/register">
                <button className="primary-btn">
                  Register
                </button>
              </Link>
            </>
          )}

          {user && (
            <>
              <Link to="/goal">Goals</Link>
              <Link to="/dashboard">
                Dashboard
              </Link>

              <Link to="/progress">
                Progress
              </Link>

              <Link to="/mealhistory">
                Meal History
              </Link>

              <Link to="/profile">
                Profile
              </Link>

              <button
                className="primary-btn"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          )}

        </div>
      </div>
    </nav>
  );
}

export default Navbar;