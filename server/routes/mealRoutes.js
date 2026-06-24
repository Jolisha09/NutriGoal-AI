const express = require("express");
const Meal = require("../models/Meal");

const router = express.Router();

/*
POST
/api/meals/add
*/

router.post("/add", async (req, res) => {
  try {
    const {
      userId,
      foodName,
      calories,
      protein,
      carbs,
      fats,
      mealType,
    } = req.body;

    const meal =
      await Meal.create({
        userId,
        foodName,
        calories,
        protein,
        carbs,
        fats,
        mealType,
      });

    res.status(201).json(meal);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

/*
GET
/api/meals/user/:userId
*/

router.get(
  "/user/:userId",
  async (req, res) => {
    try {
      const meals =
        await Meal.find({
          userId:
            req.params.userId,
        });

      res.json(meals);

    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  }
);
router.delete(
  "/delete/:id",
  async (req, res) => {
    try {
      await Meal.findByIdAndDelete(
        req.params.id
      );

      res.json({
        message:
          "Meal Deleted Successfully",
      });

    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  }
);
module.exports = router;