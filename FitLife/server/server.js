// server.js
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import foodRoutes from "./routes/foodRoutes.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// ✅ Use routes
app.use("/api/foods", foodRoutes);

// ✅ Root route
app.get("/", (req, res) => {
  res.send("API is running...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

// import express from "express";
// import mongoose from "mongoose";
// import cors from "cors";
// import dotenv from "dotenv";
// import Food from "./models/Food.js";
// import fs from "fs";

// dotenv.config();

// const app = express();
// app.use(cors());
// app.use(express.json());

// const PORT = process.env.PORT || 5000;
// const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/nutritionDB";

// // ✅ Connect MongoDB
// mongoose.connect(MONGO_URI)
//   .then(() => console.log("✅ MongoDB Connected"))
//   .catch(err => console.error("❌ MongoDB connection error:", err));

// // ✅ Default fallback foods
// const defaultFoods = [
//   {
//     id: 1,
//     name: "Banana",
//     category: "fruits",
//     serving: "1 medium (118g)",
//     calories: 105,
//     protein: 1.3,
//     carbs: 27,
//     fat: 0.4,
//     fiber: 3.1,
//     sugar: 14.4,
//     sodium: 1,
//     potassium: 422,
//     vitaminC: 10.3,
//     description: "Rich in potassium and natural sugars, perfect for pre-workout energy.",
//     benefits: ["Heart Health", "Energy Boost", "Digestive Health"],
//   },
//   {
//     id: 2,
//     name: "Chicken Breast",
//     category: "proteins",
//     serving: "3.5 oz (100g)",
//     calories: 165,
//     protein: 31,
//     carbs: 0,
//     fat: 3.6,
//     fiber: 0,
//     sugar: 0,
//     sodium: 74,
//     potassium: 256,
//     vitaminC: 0,
//     description: "Lean protein source excellent for muscle building and recovery.",
//     benefits: ["Muscle Building", "Weight Management", "High Protein"],
//   },
//   {
//     id: 3,
//     name: "Broccoli",
//     category: "vegetables",
//     serving: "1 cup chopped (91g)",
//     calories: 25,
//     protein: 3,
//     carbs: 5,
//     fat: 0.3,
//     fiber: 2.3,
//     sugar: 1.5,
//     sodium: 33,
//     potassium: 288,
//     vitaminC: 81.2,
//     description: "Nutrient-dense vegetable packed with vitamins and antioxidants.",
//     benefits: ["Immune Support", "Cancer Prevention", "Bone Health"],
//   },
// ];

// // ✅ GET route for foods
// app.get("/api/foods", async (req, res) => {
//   try {
//     const foods = await Food.find({});
//     if (foods.length > 0) {
//       return res.json(foods);
//     } else {
//       return res.json(defaultFoods); // fallback
//     }
//   } catch (err) {
//     console.error("Error fetching foods:", err);
//     return res.json(defaultFoods); // fallback if DB fails
//   }
// });

// app.listen(PORT, () => {
//   console.log(`🚀 Server running on http://localhost:${PORT}`);
// });
