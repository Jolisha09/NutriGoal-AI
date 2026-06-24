const mongoose = require("mongoose");

const mealSchema =
  new mongoose.Schema(
    {
      userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },

      foodName: {
        type: String,
        required: true,
      },

      calories: {
        type: Number,
        required: true,
      },

      protein: {
        type: Number,
        required: true,
      },

      carbs: {
        type: Number,
        required: true,
      },

      fats: {
        type: Number,
        required: true,
      },

      mealType: {
        type: String,
        default: "Meal",
      },
    },
    {
      timestamps: true,
    }
  );

module.exports =
  mongoose.model(
    "Meal",
    mealSchema
  );