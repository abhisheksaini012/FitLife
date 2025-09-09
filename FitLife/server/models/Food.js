import mongoose from "mongoose";

/* ==============================
   FoodCategory Schema
============================== */
const foodCategorySchema = new mongoose.Schema({
  _id: { type: Number, required: true },
  name: { type: String, required: true },
});
export const FoodCategory = mongoose.model("FoodCategory", foodCategorySchema);

/* ==============================
   Nutrient Schema
============================== */
const nutrientSchema = new mongoose.Schema({
  _id: { type: Number, required: true },
  name: { type: String, required: true },
  unitName: { type: String },
});
export const Nutrient = mongoose.model("Nutrient", nutrientSchema);

/* ==============================
   Food Schema
============================== */
const foodSchema = new mongoose.Schema({
  _id: { type: Number, required: true }, // fdc_id
  name: { type: String, required: true },
  categoryId: { type: Number }, // links to FoodCategory
  publicationDate: { type: String },

  // Extra fields
  serving: { type: String },
  calories: { type: Number },
  protein: { type: Number },
  carbs: { type: Number },
  fat: { type: Number },
  fiber: { type: Number },
  sugar: { type: Number },
  sodium: { type: Number },
  potassium: { type: Number },
  vitaminC: { type: Number },
  benefits: [{ type: String }],
});
export const Food = mongoose.model("Food", foodSchema);
