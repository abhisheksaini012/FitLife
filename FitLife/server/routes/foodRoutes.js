import express from "express";
import { Food, FoodCategory } from "../models/Food.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const { search = "", category = "all" } = req.query;

    const findQuery = {};
    if (search) {
      findQuery.name = { $regex: search, $options: "i" };
    }

    const foods = await Food.find(findQuery).lean();
    const cats = await FoodCategory.find({}, { _id: 1, name: 1 }).lean();
    const catMap = new Map(cats.map((c) => [c._id, c.name]));

    let mapped = foods.map((f) => ({
      _id: f._id,
      name: f.name,
      category: catMap.get(f.categoryId) || "unknown",
      serving: f.serving || "",
      description: f.name,
      calories: f.calories ?? 0,
      protein: f.protein ?? 0,
      carbs: f.carbs ?? 0,
      fat: f.fat ?? 0,
      fiber: f.fiber ?? 0,
      sugar: f.sugar ?? 0,
      sodium: f.sodium ?? 0,
      potassium: f.potassium ?? 0,
      vitaminC: f.vitaminC ?? 0,
      benefits: Array.isArray(f.benefits) ? f.benefits : [],
    }));

    if (category !== "all") {
      mapped = mapped.filter((m) =>
        m.category.toLowerCase().includes(category.toLowerCase())
      );
    }

    res.json(mapped);
  } catch (err) {
    console.error("❌ Error fetching foods:", err);
    res.status(500).json({ message: "Server error" });
  }
});


export default router;
