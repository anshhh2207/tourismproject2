import express from "express";
import userModel from "../models/user.js";

const router = express.Router();

// 🟢 Signup API
router.post("/signup", async (req, res) => {
  try {
    console.log(req.body);
    await userModel(req.body).save();
    res.status(200).send({ message: "User added successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).send({ message: "Something went wrong" });
  }
});

// 🟢 Login API
router.post("/login", async (req, res) => {
  try {
    const user = await userModel.findOne({ Email: req.body.Email });
    if (!user) {
      return res.send({ message: "User not found" });
    }

    if (user.Password === req.body.Password) {
      return res
        .status(200)
        .send({ message: `Welcome ${user.role}`, user });
    }

    return res.send({ message: "Invalid password" });
  } catch (error) {
    console.error(error);
    res.status(500).send({ message: "Something went wrong" });
  }
});

export default router;
