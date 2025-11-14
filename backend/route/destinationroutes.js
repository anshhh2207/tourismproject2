import express from "express";
import Destination from "../models/Destination.js";

const router = express.Router();

// CREATE
router.post("/", async (req, res) => {
  try {
    const newDest = new Destination(req.body);
    const savedDest = await newDest.save();
    res.status(200).json(savedDest);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// READ ALL
router.get("/", async (req, res) => {
  try {
    const destinations = await Destination.find();
    res.status(200).json(destinations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// UPDATE
router.put("/:id", async (req, res) => {
  try {
    const updatedDest = await Destination.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json(updatedDest);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    await Destination.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Destination deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
