import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import SetupGoal from "./pages/SetupGoal";
import Dashboard from "./pages/Dashboard";
import AddMeal from "./pages/AddMeal";
import Progress from "./pages/Progress";
import MealHistory from "./pages/MealHistory";
import Profile from "./pages/Profile";
import ProtectedRoute from "./components/ProtectedRoute";
function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />
        <Route
  path="/profile"
  element={<Profile />}
/>
        <Route path="/goal" element={<SetupGoal />} />

        <Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>

        <Route path="/addmeal" element={<AddMeal />} />
        <Route
  path="/mealhistory"
  element={<MealHistory />}
/>
        <Route path="/progress" element={<Progress />} />

      </Routes>
    </BrowserRouter>
  );
}
export default App;