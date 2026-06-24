import Navbar from "../components/Navbar";
import { useState } from "react";
import axios from "axios";

function Profile() {
  const user =
    JSON.parse(
      localStorage.getItem("user")
    ) || {};

  const goal =
    user.goal ||
    localStorage.getItem("goal") ||
    "Not Selected";

  const [isEditing, setIsEditing] =
    useState(false);

  const [name, setName] =
    useState(user.name || "");

  const [age, setAge] =
    useState(user.age || "");

  const [heightValue, setHeightValue] =
    useState(user.height || "");

  const [weightValue, setWeightValue] =
    useState(user.weight || "");

  const [goalValue, setGoalValue] =
    useState(user.goal || "");

  const handleUpdate = async () => {
    try {
      const response =
        await axios.put(
          `http://localhost:5000/api/auth/update/${user.id || user._id}`,
          {
            name,
            age,
            height: heightValue,
            weight: weightValue,
            goal: goalValue,
          }
        );

      localStorage.setItem(
        "user",
        JSON.stringify(response.data)
      );

      alert(
        "Profile Updated Successfully 🚀"
      );

      window.location.reload();

    } catch (error) {
      console.log(error);

      alert(
        "Failed to Update Profile"
      );
    }
  };

  const height =
    Number(user.height) || 170;

  const weight =
    Number(user.weight) || 70;

  const bmi = (
    weight /
    ((height / 100) *
      (height / 100))
  ).toFixed(1);

  let bmiStatus = "";

  if (bmi < 18.5)
    bmiStatus = "Underweight";
  else if (bmi < 25)
    bmiStatus = "Normal";
  else if (bmi < 30)
    bmiStatus = "Overweight";
  else bmiStatus = "Obese";

  return (
    <>
      <Navbar />

      <div className="page">
        <div className="container">

          <h1 className="section-title">
            My Profile 👤
          </h1>

          <div
            className="grid-2"
            style={{
              marginTop: "30px",
            }}
          >

            {/* Profile Card */}

            <div
  className="card"
  style={{
    minHeight: "270px",
  }}
>

  <div
    style={{
      width: "80px",
      height: "80px",
      borderRadius: "50%",
      background: "#dcfce7",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "35px",
      marginBottom: "15px",
    }}
  >
    👤
  </div>

  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "20px",
    }}
  >
    <h2
  style={{
    marginBottom: "20px",
  }}
>
  Personal Details
</h2>

    <button
      className="primary-btn"
      onClick={() =>
        setIsEditing(!isEditing)
      }
    >
      ✏️ Edit
    </button>
  </div>

              <p>
                <strong>
                  Name:
                </strong>{" "}
                {user.name}
              </p>

              <p>
                <strong>
                  Age:
                </strong>{" "}
                {user.age}
              </p>

              <p>
                <strong>
                  Height:
                </strong>{" "}
                {height} cm
              </p>

              <p>
                <strong>
                  Weight:
                </strong>{" "}
                {weight} kg
              </p>

              <p>
                <strong>
                  Goal:
                </strong>{" "}
                {goal}
              </p>

              {isEditing && (
                <>
                  <hr
                    style={{
                      margin:
                        "20px 0",
                    }}
                  />

                  <input
                    type="text"
                    className="input-field"
                    value={name}
                    onChange={(e) =>
                      setName(
                        e.target.value
                      )
                    }
                    placeholder="Name"
                  />

                  <input
                    type="number"
                    className="input-field"
                    value={age}
                    onChange={(e) =>
                      setAge(
                        e.target.value
                      )
                    }
                    placeholder="Age"
                  />

                  <input
                    type="number"
                    className="input-field"
                    value={heightValue}
                    onChange={(e) =>
                      setHeightValue(
                        e.target.value
                      )
                    }
                    placeholder="Height"
                  />

                  <input
                    type="number"
                    className="input-field"
                    value={weightValue}
                    onChange={(e) =>
                      setWeightValue(
                        e.target.value
                      )
                    }
                    placeholder="Weight"
                  />

                  <select
                    className="input-field"
                    value={goalValue}
                    onChange={(e) =>
                      setGoalValue(
                        e.target.value
                      )
                    }
                  >
                    <option value="">
                      Select Goal
                    </option>

                    <option value="Weight Loss">
                      Weight Loss
                    </option>

                    <option value="Weight Gain">
                      Weight Gain
                    </option>

                    <option value="Muscle Building">
                      Muscle Building
                    </option>

                    <option value="Maintenance">
                      Maintenance
                    </option>
                  </select>

                  <button
                    className="primary-btn"
                    style={{
                      marginTop:
                        "15px",
                    }}
                    onClick={
                      handleUpdate
                    }
                  >
                    Update Profile 🚀
                  </button>
                </>
              )}
            </div>

            {/* BMI Card */}

            <div
  className="card"
  style={{
    minHeight: "270px",
  }}
>

              <h2>
                BMI Analysis 📊
              </h2>

              <p
                style={{
                  marginTop:
                    "15px",
                }}
              >
                Keep maintaining a
                healthy lifestyle and
                track your meals
                consistently.
              </p>

              <h1
                className="text-green"
                style={{
                  marginTop:
                    "20px",
                }}
              >
                {bmi}
              </h1>

              <p
                style={{
                  marginTop:
                    "10px",
                }}
              >
                Status:
                {" "}
                {bmiStatus}
              </p>

              <hr
                style={{
                  margin:
                    "20px 0",
                }}
              />

              <p>
                Recommended Daily
                Calories:
              </p>

              <h3
                className="text-blue"
              >
                {goal ===
                "Weight Loss"
                  ? "1800 kcal"
                  : goal ===
                    "Weight Gain"
                  ? "2800 kcal"
                  : goal ===
                    "Muscle Building"
                  ? "2500 kcal"
                  : "2200 kcal"}
              </h3>

            </div>

          </div>

        </div>
      </div>
    </>
  );
}

export default Profile;