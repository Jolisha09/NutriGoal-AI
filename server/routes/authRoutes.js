const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

/*
POST
/api/auth/register
*/

router.post("/register", async (req, res) => {
  try {
    const {
  name,
  email,
  password,
  age,
  height,
  weight,
  goal,
} = req.body;

    const userExists = await User.findOne({
      email,
    });

    if (userExists) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    const salt = await bcrypt.genSalt(10);

    const hashedPassword =
      await bcrypt.hash(
        password,
        salt
      );

    const user = await User.create({
  name,
  email,
  password: hashedPassword,
  age,
  height,
  weight,
  goal,
});

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      age: user.age,
      height: user.height,
      weight: user.weight,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

/*
POST
/api/auth/login
*/

router.post("/login", async (req, res) => {
  try {
    const {
      email,
      password,
    } = req.body;

    const user =
      await User.findOne({
        email,
      });

    if (!user) {
      return res.status(400).json({
        message: "Invalid Email",
      });
    }

    const isMatch =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid Password",
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

   res.status(200).json({
  token,
  user: {
    id: user._id,
    name: user.name,
    email: user.email,
    age: user.age,
    height: user.height,
    weight: user.weight,
    goal: user.goal,
  },
});

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

/*
TEST ROUTE
*/

router.get("/test", (req, res) => {
  res.send("Auth Route Working");
});
router.put("/goal/:id", async (req, res) => {
  try {
    const { goal } = req.body;

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { goal },
      { new: true }
    );

    res.json(user);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});
router.put(
  "/update/:id",
  async (req, res) => {
    try {
      const {
        name,
        age,
        height,
        weight,
        goal,
      } = req.body;

      const user =
        await User.findByIdAndUpdate(
          req.params.id,
          {
            name,
            age,
            height,
            weight,
            goal,
          },
          {
            new: true,
          }
        );

      res.json(user);

    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  }
);
module.exports = router;