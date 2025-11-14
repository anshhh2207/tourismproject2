import express from "express";
import multer from "multer";
import Hotel from "../models/Hotel.js";


const router = express.Router();
const upload = multer({ dest: "uploads/" });

// ✅ Add hotel
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const { name, destinationId, description } = req.body;
    const image = req.file ? req.file.path : null;
    const hotel = await Hotel.create({ name, destinationId, description, image });
    res.status(201).json(hotel);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✅ Get all hotels
router.get("/", async (req, res) => {
  try {
    const hotels = await Hotel.find().populate("destinationId");
    res.json(hotels);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✅ Update hotel
router.put("/:id", upload.single("image"), async (req, res) => {
  try {
    const { name, destinationId, description } = req.body;
    const image = req.file ? req.file.path : req.body.image;
    const updated = await Hotel.findByIdAndUpdate(
      req.params.id,
      { name, destinationId, description, image },
      { new: true }
    );
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✅ Delete hotel
router.delete("/:id", async (req, res) => {
  try {
    await Hotel.findByIdAndDelete(req.params.id);
    res.json({ message: "Hotel deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✅ Export the router
export default router;
