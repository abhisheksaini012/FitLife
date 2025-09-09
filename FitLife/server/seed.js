import mongoose from "mongoose";
import dotenv from "dotenv";
import { Food, FoodCategory } from "./models/Food.js";
import fs from "fs";

dotenv.config();

const foodsData = JSON.parse(
  fs.readFileSync(new URL("./foods.json", import.meta.url))
);

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    // clear old data
    await Food.deleteMany();
    await FoodCategory.deleteMany();

    // create categories from foods.json
    const categories = [...new Set(foodsData.map((f) => f.foodCategory))];
    const catDocs = await FoodCategory.insertMany(
      categories.map((c, idx) => ({ _id: idx + 1, name: c }))
    );
    const catMap = new Map(catDocs.map((c) => [c.name, c._id]));

    // map foods.json -> Food schema
    const mappedFoods = foodsData.map((f) => {
      const nutrients = {};
      for (let n of f.nutrients) {
        switch (n.name.toLowerCase()) {
          case "energy":
            nutrients.calories = n.value;
            break;
          case "protein":
            nutrients.protein = n.value;
            break;
          case "carbohydrates":
            nutrients.carbs = n.value;
            break;
          case "fat":
            nutrients.fat = n.value;
            break;
          case "fiber":
            nutrients.fiber = n.value;
            break;
          case "sugar":
            nutrients.sugar = n.value;
            break;
          case "sodium":
            nutrients.sodium = n.value;
            break;
          case "potassium":
            nutrients.potassium = n.value;
            break;
          case "vitamin c":
            nutrients.vitaminC = n.value;
            break;
        }
      }

      return {
        _id: f.fdcId,
        name: f.description,
        categoryId: catMap.get(f.foodCategory),
        publicationDate: f.publicationDate,
        serving: "100g", // default serving
        ...nutrients,
      };
    });

    await Food.insertMany(mappedFoods);

    console.log("✅ Data seeded successfully");
    process.exit();
  } catch (error) {
    console.error("❌ Error seeding data:", error);
    process.exit(1);
  }
};

seedData();


// import mongoose from "mongoose";
// import Food from "./models/Food.js";

// mongoose.connect("mongodb://127.0.0.1:27017/nutritionDB");

// const foods = [
//   {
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
//     benefits: ["Heart Health", "Energy Boost", "Digestive Health"]
//   },
//   {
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
//     benefits: ["Muscle Building", "Weight Management", "High Protein"]
//   },
//   {
//     name: "Grapes",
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
//     benefits: ["Heart Health", "Energy Boost", "Digestive Health"]
//   },
//   {
//     name: "chana",
//     category: "grains",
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
//     benefits: ["Heart Health", "Energy Boost", "Digestive Health"]
//   },
//   // ... add all other foods here
// ];

// const seedDB = async () => {
//   await Food.deleteMany({});
//   await Food.insertMany(foods);
//   console.log("✅ Database seeded!");
//   mongoose.connection.close();
// };

// seedDB();


// import mongoose from "mongoose";
// import Food from "./models/Food.js";

// mongoose.connect("mongodb://127.0.0.1:27017/nutritionDB", {
//   useNewUrlParser: true,
//   useUnifiedTopology: true,
// });

// const foods = [
//   {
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
//     name: "Grapes",
//     category: "fruits",
//     serving: "1 cup (151g)",
//     calories: 104,
//     protein: 1.1,
//     carbs: 27.3,
//     fat: 0.2,
//     fiber: 1.4,
//     sugar: 23.4,
//     sodium: 3,
//     potassium: 288,
//     vitaminC: 4,
//     description: "Refreshing fruit packed with antioxidants.",
//     benefits: ["Heart Health", "Hydration", "Immune Support"],
//   },
//   {
//     name: "Chickpeas",
//     category: "grains",
//     serving: "1 cup cooked (164g)",
//     calories: 269,
//     protein: 14.5,
//     carbs: 45,
//     fat: 4.2,
//     fiber: 12.5,
//     sugar: 8,
//     sodium: 11,
//     potassium: 477,
//     vitaminC: 2,
//     description: "Great plant-based protein source and fiber-rich legume.",
//     benefits: ["Digestive Health", "Muscle Building", "Heart Health"],
//   },
// ];

// const seedDB = async () => {
//   try {
//     await Food.deleteMany({});
//     await Food.insertMany(foods);
//     console.log("✅ Database seeded!");
//   } catch (err) {
//     console.error("❌ Error seeding DB:", err);
//   } finally {
//     mongoose.disconnect();
//   }
// };

// seedDB();


// seed-lite.js
// import fs from "fs";
// import path from "path";
// import csv from "csv-parser";
// import dotenv from "dotenv";
// import mongoose from "mongoose";
// import fetch from "node-fetch"; // for downloading
// import Food from "./models/Food.js";

// dotenv.config();

// const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/nutritionDB";
// const USDA_DIR = process.env.USDA_DIR || "./usda";

// // USDA bulk download links (latest CSVs)
// const USDA_URLS = {
//   food: "https://fdc.nal.usda.gov/fdc-datasets/food.csv.zip",
//   nutrient: "https://fdc.nal.usda.gov/fdc-datasets/nutrient.csv.zip",
//   food_nutrient: "https://fdc.nal.usda.gov/fdc-datasets/food_nutrient.csv.zip",
//   food_category: "https://fdc.nal.usda.gov/fdc-datasets/food_category.csv.zip",
// };

// // Ensure directory exists
// if (!fs.existsSync(USDA_DIR)) {
//   fs.mkdirSync(USDA_DIR, { recursive: true });
// }

// // Helper: download + unzip CSV
// async function downloadCSV(name) {
//   const url = USDA_URLS[name];
//   const dest = path.join(USDA_DIR, `${name}.csv`);

//   if (fs.existsSync(dest)) {
//     console.log(`✅ Found ${name}.csv locally`);
//     return dest;
//   }

//   console.log(`⬇️ Downloading ${name}.csv.zip from USDA...`);
//   const res = await fetch(url);
//   if (!res.ok) throw new Error(`Failed to fetch ${url}`);
//   const buffer = await res.arrayBuffer();
//   const zipPath = path.join(USDA_DIR, `${name}.csv.zip`);
//   fs.writeFileSync(zipPath, Buffer.from(buffer));

//   // unzip
//   const unzipper = await import("unzipper");
//   await fs.createReadStream(zipPath).pipe(unzipper.Extract({ path: USDA_DIR })).promise();
//   fs.unlinkSync(zipPath); // cleanup zip

//   console.log(`✅ Extracted ${name}.csv`);
//   return dest;
// }

// // Load CSV into memory
// const loadCSV = (filename) => {
//   return new Promise((resolve, reject) => {
//     const results = [];
//     fs.createReadStream(filename)
//       .pipe(csv())
//       .on("data", (row) => results.push(row))
//       .on("end", () => resolve(results))
//       .on("error", reject);
//   });
// };

// async function seedLite() {
//   console.log("📥 Preparing USDA CSVs...");

//   // Download if missing
//   const foodFile = await downloadCSV("food");
//   const nutrientFile = await downloadCSV("nutrient");
//   const foodNutrientFile = await downloadCSV("food_nutrient");
//   const categoryFile = await downloadCSV("food_category");

//   console.log("📖 Loading CSVs...");
//   const [foods, nutrients, foodNutrients, categories] = await Promise.all([
//     loadCSV(foodFile),
//     loadCSV(nutrientFile),
//     loadCSV(foodNutrientFile),
//     loadCSV(categoryFile),
//   ]);

//   // Category map
//   const categoryMap = {};
//   categories.forEach((c) => {
//     categoryMap[c.id] = c.description;
//   });

//   // Nutrient mapping
//   const nutrientMap = {
//     Energy: "calories",
//     Protein: "protein",
//     "Total lipid (fat)": "fat",
//     "Carbohydrate, by difference": "carbs",
//     "Fiber, total dietary": "fiber",
//     "Sugars, total including NLEA": "sugar",
//     "Sodium, Na": "sodium",
//     "Potassium, K": "potassium",
//     "Vitamin C, total ascorbic acid": "vitaminC",
//   };

//   const nutrientIdToField = {};
//   nutrients.forEach((n) => {
//     const field = nutrientMap[n.name];
//     if (field) nutrientIdToField[n.id] = field;
//   });

//   // Build foods
//   const usdaFoods = {};
//   foods.forEach((f) => {
//     if (!["foundation_food", "survey_fndds_food"].includes(f.data_type)) return;

//     usdaFoods[f.fdc_id] = {
//       name: f.description,
//       category: categoryMap[f.food_category_id] || "Other",
//       serving: "100g",
//       calories: 0,
//       protein: 0,
//       carbs: 0,
//       fat: 0,
//       fiber: 0,
//       sugar: 0,
//       sodium: 0,
//       potassium: 0,
//       vitaminC: 0,
//       sourceFdcId: f.fdc_id,
//       description: "USDA FoodData Central",
//       benefits: [],
//     };
//   });

//   // Attach nutrients
//   foodNutrients.forEach((fn) => {
//     const food = usdaFoods[fn.fdc_id];
//     if (!food) return;
//     const field = nutrientIdToField[fn.nutrient_id];
//     if (!field) return;
//     const val = parseFloat(fn.amount);
//     if (!isNaN(val)) food[field] = val;
//   });

//   return Object.values(usdaFoods);
// }

// async function run() {
//   await mongoose.connect(MONGODB_URI);
//   console.log("✅ Connected to MongoDB");

//   await Food.deleteMany({});
//   const usdaFoods = await seedLite();
//   await Food.insertMany(usdaFoods);

//   console.log(`🎉 Inserted ${usdaFoods.length} USDA Lite foods`);
//   await mongoose.disconnect();
// }

// run();

// server/seedFoods.js
// import mongoose from "mongoose";
// import dotenv from "dotenv";
// import Food from "./models/Food.js";
// import fs from "fs";

// dotenv.config();

// const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/nutritionDB";

// // ✅ Load USDA foods from foods.json
// const usdaFoods = JSON.parse(fs.readFileSync("./foods.json", "utf-8"));

// // ✅ Default foods (your hardcoded items)
// const defaultFoods = [
//   {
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
//     description:
//       "Rich in potassium and natural sugars, perfect for pre-workout energy.",
//     benefits: ["Heart Health", "Energy Boost", "Digestive Health"],
//   },
//   {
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

// async function seedFoods() {
//   try {
//     await mongoose.connect(MONGO_URI);
//     console.log("✅ Connected to MongoDB");

//     // Clear old data
//     await Food.deleteMany({});

//     // Insert both USDA + default foods
//     await Food.insertMany([...defaultFoods, ...usdaFoods]);

//     console.log(
//       `🍎 Inserted ${defaultFoods.length} default foods + ${usdaFoods.length} USDA foods`
//     );

//     await mongoose.disconnect();
//   } catch (err) {
//     console.error("❌ Error seeding foods:", err);
//     process.exit(1);
//   }
// }

// seedFoods();
