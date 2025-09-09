// check.js
import mongoose from "mongoose";
import Food from "./models/Food.js"; // <-- make sure this points to your Food model

const MONGO_URI = "mongodb://127.0.0.1:27017/nutritionDB"; // same DB as seeding

async function checkDB() {
  try {
    await mongoose.connect(MONGO_URI);

    const count = await Food.countDocuments();
    console.log("🍎 Total foods in DB:", count);

    const sample = await Food.findOne();
    console.log("📌 Sample food:", sample);

    await mongoose.disconnect();
  } catch (err) {
    console.error("❌ Error connecting to MongoDB:", err);
  }
}

checkDB();
 