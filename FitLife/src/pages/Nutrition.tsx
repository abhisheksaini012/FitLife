import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, Zap, Scale } from "lucide-react";

// ✅ Define a type for your food items
interface Food {
  _id: string;
  name: string;
  serving: string;
  category: string;
  description?: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  sugar: number;
  sodium: number;
  potassium: number;
  vitaminC?: number;
  benefits?: string[];
}

// ✅ Default foods (always available)
const defaultFoods: Food[] = [
  {
    _id: "1",
    name: "Apple",
    serving: "1 medium (182g)",
    category: "Fruits",
    description: "A crisp, sweet fruit rich in fiber and vitamin C.",
    calories: 95,
    protein: 0.5,
    carbs: 25,
    fat: 0.3,
    fiber: 4,
    sugar: 19,
    sodium: 2,
    potassium: 195,
    vitaminC: 8,
    benefits: ["Boosts immunity", "Supports digestion"],
  },
  {
    _id: "2",
    name: "Banana",
    serving: "1 medium (118g)",
    category: "Fruits",
    description: "A convenient snack rich in potassium and quick energy.",
    calories: 105,
    protein: 1.3,
    carbs: 27,
    fat: 0.3,
    fiber: 3.1,
    sugar: 14,
    sodium: 1,
    potassium: 422,
    vitaminC: 10,
    benefits: ["Supports heart health", "Boosts energy"],
  },
  {
    _id: "3",
    name: "Orange",
    serving: "1 medium (131g)",
    category: "Fruits",
    description: "Juicy citrus fruit high in vitamin C.",
    calories: 62,
    protein: 1.2,
    carbs: 15,
    fat: 0.2,
    fiber: 3.1,
    sugar: 12,
    sodium: 0,
    potassium: 237,
    vitaminC: 70,
    benefits: ["Boosts immunity", "Hydrating"],
  },
  {
    _id: "4",
    name: "Strawberries",
    serving: "1 cup (152g)",
    category: "Fruits",
    description: "Sweet red berries packed with antioxidants.",
    calories: 49,
    protein: 1,
    carbs: 12,
    fat: 0.5,
    fiber: 3,
    sugar: 7,
    sodium: 1,
    potassium: 220,
    vitaminC: 89,
    benefits: ["Supports skin health", "Rich in antioxidants"],
  },
  {
    _id: "5",
    name: "Broccoli",
    serving: "1 cup (91g)",
    category: "Vegetables",
    description: "A nutrient-dense vegetable high in fiber and antioxidants.",
    calories: 31,
    protein: 2.5,
    carbs: 6,
    fat: 0.3,
    fiber: 2.4,
    sugar: 1.5,
    sodium: 30,
    potassium: 288,
    vitaminC: 81,
    benefits: ["Supports heart health", "Rich in antioxidants"],
  },
  {
    _id: "6",
    name: "Carrot",
    serving: "1 medium (61g)",
    category: "Vegetables",
    description: "Crunchy root vegetable, excellent source of vitamin A.",
    calories: 25,
    protein: 0.6,
    carbs: 6,
    fat: 0.1,
    fiber: 1.7,
    sugar: 2.9,
    sodium: 42,
    potassium: 195,
    vitaminC: 6,
    benefits: ["Supports eye health", "Improves skin health"],
  },
];

const categories: { id: string; name: string }[] = [
  { id: "all", name: "All Foods" },
  { id: "fruits", name: "Fruits" },
  { id: "vegetables", name: "Vegetables" },
  { id: "proteins", name: "Proteins" },
  { id: "grains", name: "Grains" },
  { id: "dairy", name: "Dairy" },
];

const Nutrition = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [dbFoods, setDbFoods] = useState<Food[]>([]);

  // ✅ fetch DB foods only once
  useEffect(() => {
    const fetchFoods = async () => {
      try {
        const res = await fetch("/api/foods");
        if (!res.ok) throw new Error("Backend not available");
        const data: Food[] = await res.json();
        setDbFoods(data);
      } catch (err) {
        console.error("❌ Error fetching foods:", err);
      }
    };
    fetchFoods();
  }, [searchTerm]);

  // ✅ Instant filtering (frontend + DB search)
const filteredFoods = (() => {
  // 1. If no search term → just show default foods
  if (!searchTerm.trim()) {
    return defaultFoods.filter((food) => {
      const matchesCategory =
        selectedCategory === "all" ||
        food.category.toLowerCase() === selectedCategory.toLowerCase();
      return matchesCategory;
    });
  }

  // 2. If searching → prefer DB foods (if available), fallback to default
  const sourceFoods = dbFoods.length > 0 ? dbFoods : defaultFoods; 

  return sourceFoods.filter((food) => {
    const matchesCategory =
      selectedCategory === "all" ||
      food.category.toLowerCase() === selectedCategory.toLowerCase();

    const matchesSearch = food.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });
})();


  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case "fruits":
        return "bg-red-500/20 text-red-400";
      case "vegetables":
        return "bg-green-500/20 text-green-400";
      case "proteins":
        return "bg-blue-500/20 text-blue-400";
      case "grains":
        return "bg-yellow-500/20 text-yellow-400";
      case "dairy":
        return "bg-purple-500/20 text-purple-400";
      default:
        return "bg-gray-500/20 text-gray-400";
    }
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-white mb-4">
            Nutrition Database
          </h1>
          <p className="text-white/70 text-lg">
            Comprehensive nutritional information for healthy eating and meal
            planning
          </p>
        </motion.div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search foods..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedCategory === category.id
                    ? "bg-blue-500 text-white"
                    : "bg-white/10 text-white/70 hover:bg-white/20 hover:text-white"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Foods Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredFoods.map((food, index) => (
            <motion.div
              key={food._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white mb-1">
                    {food.name}
                  </h3>
                  <p className="text-white/60 text-sm mb-2">{food.serving}</p>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(
                      food.category
                    )}`}
                  >
                    {food.category}
                  </span>
                </div>
              </div>

              <p className="text-white/70 text-sm mb-4">{food.description}</p>

              {/* Macronutrients */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-white/5 rounded-lg p-3">
                  <div className="flex items-center mb-2">
                    <Zap className="w-4 h-4 text-orange-400 mr-2" />
                    <span className="text-sm font-medium text-white">
                      Calories
                    </span>
                  </div>
                  <div className="text-xl font-bold text-orange-400">
                    {food.calories}
                  </div>
                </div>
                <div className="bg-white/5 rounded-lg p-3">
                  <div className="flex items-center mb-2">
                    <Scale className="w-4 h-4 text-blue-400 mr-2" />
                    <span className="text-sm font-medium text-white">
                      Protein
                    </span>
                  </div>
                  <div className="text-xl font-bold text-blue-400">
                    {food.protein}g
                  </div>
                </div>
              </div>

              {/* Detailed Nutrients */}
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-white/70">Carbohydrates</span>
                  <span className="text-white">{food.carbs}g</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/70">Fat</span>
                  <span className="text-white">{food.fat}g</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/70">Fiber</span>
                  <span className="text-white">{food.fiber}g</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/70">Sugar</span>
                  <span className="text-white">{food.sugar}g</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/70">Sodium</span>
                  <span className="text-white">{food.sodium}mg</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/70">Potassium</span>
                  <span className="text-white">{food.potassium}mg</span>
                </div>
                {food.vitaminC && food.vitaminC > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-white/70">Vitamin C</span>
                    <span className="text-white">{food.vitaminC}mg</span>
                  </div>
                )}
              </div>

              {/* Health Benefits */}
              {food.benefits && food.benefits.length > 0 && (
                <div>
                  <h4 className="text-sm font-medium text-white mb-2">
                    Health Benefits:
                  </h4>
                  <div className="flex flex-wrap gap-1">
                    {food.benefits.map((benefit, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 bg-green-500/20 text-green-400 rounded text-xs"
                      >
                        {benefit}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {filteredFoods.length === 0 && (
          <div className="text-center py-12">
            <div className="text-white/60 text-lg">
              No foods found matching your criteria
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Nutrition;

// import { useState, useEffect } from 'react';
// import { motion } from 'framer-motion';
// import { Search, Zap, Scale } from 'lucide-react';

// // ✅ Define a type for your food items
// interface Food {
//   _id: string;
//   name: string;
//   serving: string;
//   category: string;
//   description?: string;
//   calories: number;
//   protein: number;
//   carbs: number;
//   fat: number;
//   fiber: number;
//   sugar: number;
//   sodium: number;
//   potassium: number;
//   vitaminC?: number;
//   benefits?: string[];
// }

// const Nutrition = () => {
//   const [foods, setFoods] = useState<Food[]>([]);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedCategory, setSelectedCategory] = useState('all');
//   const [] = useState(false);

//   // ✅ Default fallback foods (if API fails)
//   const defaultFoods: Food[] = [
//     { _id:"1", name:"Apple", serving:"1 medium (182g)", category:"Fruits", description:"A crisp, sweet fruit rich in fiber and vitamin C.", calories:95, protein:0.5, carbs:25, fat:0.3, fiber:4, sugar:19, sodium:2, potassium:195, vitaminC:8, benefits:["Boosts immunity","Supports digestion"] },
//     { _id:"2", name:"Banana", serving:"1 medium (118g)", category:"Fruits", description:"A convenient snack rich in potassium and quick energy.", calories:105, protein:1.3, carbs:27, fat:0.3, fiber:3.1, sugar:14, sodium:1, potassium:422, vitaminC:10, benefits:["Supports heart health","Boosts energy"] },
//     { _id:"3", name:"Orange", serving:"1 medium (131g)", category:"Fruits", description:"Juicy citrus fruit high in vitamin C.", calories:62, protein:1.2, carbs:15, fat:0.2, fiber:3.1, sugar:12, sodium:0, potassium:237, vitaminC:70, benefits:["Boosts immunity","Hydrating"] },
//     { _id:"4", name:"Strawberries", serving:"1 cup (152g)", category:"Fruits", description:"Sweet red berries packed with antioxidants.", calories:49, protein:1, carbs:12, fat:0.5, fiber:3, sugar:7, sodium:1, potassium:220, vitaminC:89, benefits:["Supports skin health","Rich in antioxidants"] },
//     { _id:"5", name:"Broccoli", serving:"1 cup (91g)", category:"Vegetables", description:"A nutrient-dense vegetable high in fiber and antioxidants.", calories:31, protein:2.5, carbs:6, fat:0.3, fiber:2.4, sugar:1.5, sodium:30, potassium:288, vitaminC:81, benefits:["Supports heart health","Rich in antioxidants"] },
//     { _id:"6", name:"Carrot", serving:"1 medium (61g)", category:"Vegetables", description:"Crunchy root vegetable, excellent source of vitamin A.", calories:25, protein:0.6, carbs:6, fat:0.1, fiber:1.7, sugar:2.9, sodium:42, potassium:195, vitaminC:6, benefits:["Supports eye health","Improves skin health"] },
//   ];

//   const categories = [
//     { id: 'all', name: 'All Foods' },
//     { id: 'fruits', name: 'Fruits' },
//     { id: 'vegetables', name: 'Vegetables' },
//     { id: 'proteins', name: 'Proteins' },
//     { id: 'grains', name: 'Grains' },
//     { id: 'dairy', name: 'Dairy' },
//   ];

//   // 🔥 Fetch foods
//   useEffect(() => {
//     let abort = false;
//     const fetchFoods = async () => {
//       try {
//         (true);
//         const res = await fetch(
//           `http://localhost:5000/api/foods?search=${encodeURIComponent(searchTerm)}&category=${encodeURIComponent(selectedCategory)}`
//         );
//         if (!res.ok) throw new Error('API failed');
//         const data: Food[] = await res.json();

//         if (!abort) {
//           if (Array.isArray(data) && data.length > 0) {
//             setFoods(data);
//           } else {
//             setFoods(defaultFoods);
//           }
//         }
//       } catch (err) {
//         console.error('❌ Error fetching foods:', err);
//         if (!abort) setFoods(defaultFoods);
//       } finally {
//         if (!abort) (false);
//       }
//     };
//     fetchFoods();
//     return () => { abort = true; };
//   }, [searchTerm, selectedCategory]);

//   const filteredFoods = foods.filter((food) =>
//     food.name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const getCategoryColor = (category: string) => {
//     const c = category.toLowerCase();
//     if (c.includes('fruit')) return 'bg-red-500/20 text-red-400';
//     if (c.includes('vegetable')) return 'bg-green-500/20 text-green-400';
//     if (c.includes('protein') || c.includes('meat') || c.includes('poultry') || c.includes('seafood'))
//       return 'bg-blue-500/20 text-blue-400';
//     if (c.includes('grain') || c.includes('cereal'))
//       return 'bg-yellow-500/20 text-yellow-400';
//     if (c.includes('dairy') || c.includes('milk') || c.includes('cheese') || c.includes('yogurt'))
//       return 'bg-purple-500/20 text-purple-400';
//     return 'bg-gray-500/20 text-gray-400';
//   };

//   return (
//     <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
//       {/* Search bar */}
//       <div className="flex items-center gap-3 mb-6 max-w-xl mx-auto">
//         <Search className="w-5 h-5 text-gray-500" />
//         <input
//           type="text"
//           placeholder="Search foods..."
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           className="border rounded-lg px-3 py-2 w-full"
//         />
//       </div>
      


//       {/* Categories */}
//       <div className="flex flex-wrap justify-center gap-3 mb-8">
//         {categories.map((cat) => (
//           <button
//             key={cat.id}
//             onClick={() => setSelectedCategory(cat.id)}
//             className={`px-4 py-2 rounded-full text-sm font-medium transition ${
//               selectedCategory === cat.id
//                 ? 'bg-blue-500 text-white'
//                 : 'bg-gray-200 text-gray-700'
//             }`}
//           >
//             {cat.name}
//           </button>
//         ))}
//       </div>

//       {/* Food cards */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {filteredFoods.map((food) => (
//           <motion.div
//             key={food._id}
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.3 }}
//             className="bg-white rounded-2xl shadow p-4 border"
//           >
//             <div className="flex justify-between items-start">
//               <h2 className="text-lg font-semibold">{food.name}</h2>
//               <span className={`px-2 py-1 rounded-full text-xs ${getCategoryColor(food.category)}`}>
//                 {food.category}
//               </span>
//             </div>
//             Macronutrients
//                <div className="grid grid-cols-2 gap-4 mb-4">
//                  <div className="bg-white/5 rounded-lg p-3">
//                    <div className="flex items-center mb-2">
//                      <Zap className="w-4 h-4 text-orange-400 mr-2" />
//                      <span className="text-sm font-medium text-white">Calories</span>
//                    </div>
//                    <div className="text-xl font-bold text-orange-400">{food.calories}</div>
//                  </div>
//                  <div className="bg-white/5 rounded-lg p-3">
//                    <div className="flex items-center mb-2">
//                      <Scale className="w-4 h-4 text-blue-400 mr-2" />
//                      <span className="text-sm font-medium text-white">Protein</span>
//                    </div>
//                    <div className="text-xl font-bold text-blue-400">{food.protein}g</div>
//                  </div>
//                </div>

//             <p className="text-sm text-gray-500">{food.serving}</p>
//             <p className="text-gray-700 mt-2">{food.description}</p>

//             <div className="mt-4 text-sm text-gray-700 space-y-1">
//               <p>Calories: {food.calories}</p>
//               <p>Protein: {food.protein}g</p>
//               <p>Carbs: {food.carbs}g</p>
//               <p>Fat: {food.fat}g</p>
//               <p>Fiber: {food.fiber}g</p>
//               <p>Sugar: {food.sugar}g</p>
//               <p>Sodium: {food.sodium}mg</p>
//               <p>Potassium: {food.potassium}mg</p>
//               {food.vitaminC && <p>Vitamin C: {food.vitaminC}mg</p>}
//             </div>

            
//             {food.benefits && food.benefits.length > 0 && (
//               <div className="mt-3 flex flex-wrap gap-2">
//                 {food.benefits.map((b, i) => (
//                   <span key={i} className="bg-green-100 text-green-600 text-xs px-2 py-1 rounded-full">
//                     {b}
//                   </span>
//                 ))}
//               </div>
//             )}
//           </motion.div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Nutrition;



// import React, { useState } from 'react';
// import { motion } from 'framer-motion';
// import { Search, Zap, Scale, Droplets, TrendingUp } from 'lucide-react';

// const Nutrition = () => {
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedCategory, setSelectedCategory] = useState('all');

//   const categories = [
//     { id: 'all', name: 'All Foods' },
//     { id: 'fruits', name: 'Fruits' },
//     { id: 'vegetables', name: 'Vegetables' },
//     { id: 'proteins', name: 'Proteins' },
//     { id: 'grains', name: 'Grains' },
//     { id: 'dairy', name: 'Dairy' }
//   ];

//   const foods = [
//     {
//       id: 1,
//       name: 'Banana',
//       category: 'fruits',
//       serving: '1 medium (118g)',
//       calories: 105,
//       protein: 1.3,
//       carbs: 27,
//       fat: 0.4,
//       fiber: 3.1,
//       sugar: 14.4,
//       sodium: 1,
//       potassium: 422,
//       vitaminC: 10.3,
//       description: 'Rich in potassium and natural sugars, perfect for pre-workout energy.',
//       benefits: ['Heart Health', 'Energy Boost', 'Digestive Health']
//     },
//     {
//       id: 2,
//       name: 'Chicken Breast',
//       category: 'proteins',
//       serving: '3.5 oz (100g)',
//       calories: 165,
//       protein: 31,
//       carbs: 0,
//       fat: 3.6,
//       fiber: 0,
//       sugar: 0,
//       sodium: 74,
//       potassium: 256,
//       vitaminC: 0,
//       description: 'Lean protein source excellent for muscle building and recovery.',
//       benefits: ['Muscle Building', 'Weight Management', 'High Protein']
//     },
//     {
//       id: 3,
//       name: 'Broccoli',
//       category: 'vegetables',
//       serving: '1 cup chopped (91g)',
//       calories: 25,
//       protein: 3,
//       carbs: 5,
//       fat: 0.3,
//       fiber: 2.3,
//       sugar: 1.5,
//       sodium: 33,
//       potassium: 288,
//       vitaminC: 81.2,
//       description: 'Nutrient-dense vegetable packed with vitamins and antioxidants.',
//       benefits: ['Immune Support', 'Cancer Prevention', 'Bone Health']
//     },
//     {
//       id: 4,
//       name: 'Brown Rice',
//       category: 'grains',
//       serving: '1 cup cooked (195g)',
//       calories: 216,
//       protein: 5,
//       carbs: 45,
//       fat: 1.8,
//       fiber: 3.5,
//       sugar: 0.7,
//       sodium: 10,
//       potassium: 84,
//       vitaminC: 0,
//       description: 'Whole grain providing sustained energy and essential nutrients.',
//       benefits: ['Sustained Energy', 'Heart Health', 'Digestive Health']
//     },
//     {
//       id: 5,
//       name: 'Greek Yogurt',
//       category: 'dairy',
//       serving: '1 cup (245g)',
//       calories: 130,
//       protein: 23,
//       carbs: 9,
//       fat: 0.7,
//       fiber: 0,
//       sugar: 9,
//       sodium: 68,
//       potassium: 240,
//       vitaminC: 0,
//       description: 'High-protein dairy product with probiotics for gut health.',
//       benefits: ['High Protein', 'Probiotics', 'Bone Health']
//     },
//     {
//       id: 6,
//       name: 'Avocado',
//       category: 'fruits',
//       serving: '1 medium (150g)',
//       calories: 234,
//       protein: 2.9,
//       carbs: 12,
//       fat: 21,
//       fiber: 10,
//       sugar: 1,
//       sodium: 11,
//       potassium: 690,
//       vitaminC: 15,
//       description: 'Nutrient-dense fruit rich in healthy monounsaturated fats.',
//       benefits: ['Heart Health', 'Healthy Fats', 'Fiber Rich']
//     },
//     {
//       id: 7,
//       name: 'Salmon',
//       category: 'proteins',
//       serving: '3.5 oz (100g)',
//       calories: 208,
//       protein: 25,
//       carbs: 0,
//       fat: 12,
//       fiber: 0,
//       sugar: 0,
//       sodium: 59,
//       potassium: 363,
//       vitaminC: 3.9,
//       description: 'Fatty fish rich in omega-3 fatty acids and high-quality protein.',
//       benefits: ['Omega-3 Fatty Acids', 'Brain Health', 'Heart Health']
//     },
//     {
//       id: 8,
//       name: 'Spinach',
//       category: 'vegetables',
//       serving: '1 cup raw (30g)',
//       calories: 7,
//       protein: 0.9,
//       carbs: 1.1,
//       fat: 0.1,
//       fiber: 0.7,
//       sugar: 0.1,
//       sodium: 24,
//       potassium: 167,
//       vitaminC: 8.4,
//       description: 'Leafy green vegetable packed with vitamins, minerals, and antioxidants.',
//       benefits: ['Iron Rich', 'Eye Health', 'Bone Health']
//     }
//   ];

//   const filteredFoods = foods.filter(food => {
//     const matchesSearch = food.name.toLowerCase().includes(searchTerm.toLowerCase());
//     const matchesCategory = selectedCategory === 'all' || food.category === selectedCategory;
//     return matchesSearch && matchesCategory;
//   });

//   const getCategoryColor = (category: string) => {
//     switch (category) {
//       case 'fruits': return 'bg-red-500/20 text-red-400';
//       case 'vegetables': return 'bg-green-500/20 text-green-400';
//       case 'proteins': return 'bg-blue-500/20 text-blue-400';
//       case 'grains': return 'bg-yellow-500/20 text-yellow-400';
//       case 'dairy': return 'bg-purple-500/20 text-purple-400';
//       default: return 'bg-gray-500/20 text-gray-400';
//     }
//   };

//   return (
//     <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-7xl mx-auto">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="text-center mb-12"
//         >
//           <h1 className="text-4xl font-bold text-white mb-4">Nutrition Database</h1>
//           <p className="text-white/70 text-lg">
//             Comprehensive nutritional information for healthy eating and meal planning
//           </p>
//         </motion.div>

//         {/* Search and Filters */}
//         <div className="mb-8 space-y-4">
//           <div className="relative max-w-md mx-auto">
//             <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
//             <input
//               type="text"
//               placeholder="Search foods..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="w-full pl-10 pr-4 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
//             />
//           </div>

//           <div className="flex flex-wrap justify-center gap-2">
//             {categories.map((category) => (
//               <button
//                 key={category.id}
//                 onClick={() => setSelectedCategory(category.id)}
//                 className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
//                   selectedCategory === category.id
//                     ? 'bg-blue-500 text-white'
//                     : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white'
//                 }`}
//               >
//                 {category.name}
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* Foods Grid */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
//           {filteredFoods.map((food, index) => (
//             <motion.div
//               key={food.id}
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: index * 0.1 }}
//               className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300"
//             >
//               <div className="flex items-start justify-between mb-4">
//                 <div className="flex-1">
//                   <h3 className="text-xl font-semibold text-white mb-1">{food.name}</h3>
//                   <p className="text-white/60 text-sm mb-2">{food.serving}</p>
//                   <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(food.category)}`}>
//                     {food.category}
//                   </span>
//                 </div>
//               </div>

//               <p className="text-white/70 text-sm mb-4">{food.description}</p>

//               {/* Macronutrients */}
//               <div className="grid grid-cols-2 gap-4 mb-4">
//                 <div className="bg-white/5 rounded-lg p-3">
//                   <div className="flex items-center mb-2">
//                     <Zap className="w-4 h-4 text-orange-400 mr-2" />
//                     <span className="text-sm font-medium text-white">Calories</span>
//                   </div>
//                   <div className="text-xl font-bold text-orange-400">{food.calories}</div>
//                 </div>
//                 <div className="bg-white/5 rounded-lg p-3">
//                   <div className="flex items-center mb-2">
//                     <Scale className="w-4 h-4 text-blue-400 mr-2" />
//                     <span className="text-sm font-medium text-white">Protein</span>
//                   </div>
//                   <div className="text-xl font-bold text-blue-400">{food.protein}g</div>
//                 </div>
//               </div>

//               {/* Detailed Nutrients */}
//               <div className="space-y-2 mb-4">
//                 <div className="flex justify-between text-sm">
//                   <span className="text-white/70">Carbohydrates</span>
//                   <span className="text-white">{food.carbs}g</span>
//                 </div>
//                 <div className="flex justify-between text-sm">
//                   <span className="text-white/70">Fat</span>
//                   <span className="text-white">{food.fat}g</span>
//                 </div>
//                 <div className="flex justify-between text-sm">
//                   <span className="text-white/70">Fiber</span>
//                   <span className="text-white">{food.fiber}g</span>
//                 </div>
//                 <div className="flex justify-between text-sm">
//                   <span className="text-white/70">Sugar</span>
//                   <span className="text-white">{food.sugar}g</span>
//                 </div>
//                 <div className="flex justify-between text-sm">
//                   <span className="text-white/70">Sodium</span>
//                   <span className="text-white">{food.sodium}mg</span>
//                 </div>
//                 <div className="flex justify-between text-sm">
//                   <span className="text-white/70">Potassium</span>
//                   <span className="text-white">{food.potassium}mg</span>
//                 </div>
//                 {food.vitaminC > 0 && (
//                   <div className="flex justify-between text-sm">
//                     <span className="text-white/70">Vitamin C</span>
//                     <span className="text-white">{food.vitaminC}mg</span>
//                   </div>
//                 )}
//               </div>

//               {/* Health Benefits */}
//               <div>
//                 <h4 className="text-sm font-medium text-white mb-2">Health Benefits:</h4>
//                 <div className="flex flex-wrap gap-1">
//                   {food.benefits.map((benefit) => (
//                     <span
//                       key={benefit}
//                       className="px-2 py-1 bg-green-500/20 text-green-400 rounded text-xs"
//                     >
//                       {benefit}
//                     </span>
//                   ))}
//                 </div>
//               </div>
//             </motion.div>
//           ))}
//         </div>

//         {filteredFoods.length === 0 && (
//           <div className="text-center py-12">
//             <div className="text-white/60 text-lg">No foods found matching your criteria</div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Nutrition;


// import React, { useState, useEffect } from 'react';
// import { motion } from 'framer-motion';
// import { Search, Zap, Scale } from 'lucide-react';
// import axios from 'axios';

// const Nutrition = () => {
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedCategory, setSelectedCategory] = useState('all');
//   const [foods, setFoods] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);

//   const categories = [
//     { id: 'all', name: 'All Foods' },
//     { id: 'fruits', name: 'Fruits' },
//     { id: 'vegetables', name: 'Vegetables' },
//     { id: 'proteins', name: 'Proteins' },
//     { id: 'grains', name: 'Grains' },
//     { id: 'dairy', name: 'Dairy' }
//   ];

//   // Fetch foods from backend
//   useEffect(() => {
//     const fetchFoods = async () => {
//       try {
//         const res = await axios.get('http://localhost:5000/api/foods');
//         setFoods(res.data);
//       } catch (err) {
//         console.error('Error fetching foods:', err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchFoods();
//   }, []);

//   const filteredFoods = foods.filter(food => {
//     const matchesSearch = food.name.toLowerCase().includes(searchTerm.toLowerCase());
//     const matchesCategory = selectedCategory === 'all' || food.category === selectedCategory;
//     return matchesSearch && matchesCategory;
//   });

//   const getCategoryColor = (category: string) => {
//     switch (category) {
//       case 'fruits': return 'bg-red-500/20 text-red-400';
//       case 'vegetables': return 'bg-green-500/20 text-green-400';
//       case 'proteins': return 'bg-blue-500/20 text-blue-400';
//       case 'grains': return 'bg-yellow-500/20 text-yellow-400';
//       case 'dairy': return 'bg-purple-500/20 text-purple-400';
//       default: return 'bg-gray-500/20 text-gray-400';
//     }
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center text-white text-xl">
//         Loading foods...
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-7xl mx-auto">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="text-center mb-12"
//         >
//           <h1 className="text-4xl font-bold text-white mb-4">Nutrition Database</h1>
//           <p className="text-white/70 text-lg">
//             Comprehensive nutritional information for healthy eating and meal planning
//           </p>
//         </motion.div>

//         {/* Search and Filters */}
//         <div className="mb-8 space-y-4">
//           <div className="relative max-w-md mx-auto">
//             <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
//             <input
//               type="text"
//               placeholder="Search foods..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="w-full pl-10 pr-4 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
//             />
//           </div>

//           <div className="flex flex-wrap justify-center gap-2">
//             {categories.map((category) => (
//               <button
//                 key={category.id}
//                 onClick={() => setSelectedCategory(category.id)}
//                 className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
//                   selectedCategory === category.id
//                     ? 'bg-blue-500 text-white'
//                     : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white'
//                 }`}
//               >
//                 {category.name}
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* Foods Grid */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
//           {filteredFoods.map((food, index) => (
//             <motion.div
//               key={food._id || food.id}
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: index * 0.1 }}
//               className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300"
//             >
//               <div className="flex items-start justify-between mb-4">
//                 <div className="flex-1">
//                   <h3 className="text-xl font-semibold text-white mb-1">{food.name}</h3>
//                   <p className="text-white/60 text-sm mb-2">{food.serving}</p>
//                   <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(food.category)}`}>
//                     {food.category}
//                   </span>
//                 </div>
//               </div>

//               <p className="text-white/70 text-sm mb-4">{food.description}</p>

//               {/* Macronutrients */}
//               <div className="grid grid-cols-2 gap-4 mb-4">
//                 <div className="bg-white/5 rounded-lg p-3">
//                   <div className="flex items-center mb-2">
//                     <Zap className="w-4 h-4 text-orange-400 mr-2" />
//                     <span className="text-sm font-medium text-white">Calories</span>
//                   </div>
//                   <div className="text-xl font-bold text-orange-400">{food.calories}</div>
//                 </div>
//                 <div className="bg-white/5 rounded-lg p-3">
//                   <div className="flex items-center mb-2">
//                     <Scale className="w-4 h-4 text-blue-400 mr-2" />
//                     <span className="text-sm font-medium text-white">Protein</span>
//                   </div>
//                   <div className="text-xl font-bold text-blue-400">{food.protein}g</div>
//                 </div>
//               </div>

//               {/* Detailed Nutrients */}
//               <div className="space-y-2 mb-4">
//                 <div className="flex justify-between text-sm">
//                   <span className="text-white/70">Carbohydrates</span>
//                   <span className="text-white">{food.carbs}g</span>
//                 </div>
//                 <div className="flex justify-between text-sm">
//                   <span className="text-white/70">Fat</span>
//                   <span className="text-white">{food.fat}g</span>
//                 </div>
//                 <div className="flex justify-between text-sm">
//                   <span className="text-white/70">Fiber</span>
//                   <span className="text-white">{food.fiber}g</span>
//                 </div>
//                 <div className="flex justify-between text-sm">
//                   <span className="text-white/70">Sugar</span>
//                   <span className="text-white">{food.sugar}g</span>
//                 </div>
//                 <div className="flex justify-between text-sm">
//                   <span className="text-white/70">Sodium</span>
//                   <span className="text-white">{food.sodium}mg</span>
//                 </div>
//                 <div className="flex justify-between text-sm">
//                   <span className="text-white/70">Potassium</span>
//                   <span className="text-white">{food.potassium}mg</span>
//                 </div>
//                 {food.vitaminC > 0 && (
//                   <div className="flex justify-between text-sm">
//                     <span className="text-white/70">Vitamin C</span>
//                     <span className="text-white">{food.vitaminC}mg</span>
//                   </div>
//                 )}
//               </div>

//               {/* Health Benefits */}
//               <div>
//                 <h4 className="text-sm font-medium text-white mb-2">Health Benefits:</h4>
//                 <div className="flex flex-wrap gap-1">
//                   {food.benefits?.map((benefit: string) => (
//                     <span
//                       key={benefit}
//                       className="px-2 py-1 bg-green-500/20 text-green-400 rounded text-xs"
//                     >
//                       {benefit}
//                     </span>
//                   ))}
//                 </div>
//               </div>
//             </motion.div>
//           ))}
//         </div>

//         {filteredFoods.length === 0 && (
//           <div className="text-center py-12">
//             <div className="text-white/60 text-lg">No foods found matching your criteria</div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Nutrition;




// import React, { useState, useEffect } from 'react';
// import { motion } from 'framer-motion';
// import { Search, Zap, Scale } from 'lucide-react';
// import axios from 'axios';

// const Nutrition = () => {
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedCategory, setSelectedCategory] = useState('all');
//   const [foods, setFoods] = useState<any[]>([]);

//   const categories = [
//     { id: 'all', name: 'All Foods' },
//     { id: 'fruits', name: 'Fruits' },
//     { id: 'vegetables', name: 'Vegetables' },
//     { id: 'proteins', name: 'Proteins' },
//     { id: 'grains', name: 'Grains' },
//     { id: 'dairy', name: 'Dairy' }
//   ];

//   // ✅ Default foods (your styling preserved)
//   const defaultFoods = [
//     {
//       id: 1,
//       name: 'Banana',
//       category: 'fruits',
//       serving: '1 medium (118g)',
//       calories: 105,
//       protein: 1.3,
//       carbs: 27,
//       fat: 0.4,
//       fiber: 3.1,
//       sugar: 14.4,
//       sodium: 1,
//       potassium: 422,
//       vitaminC: 10.3,
//       description: 'Rich in potassium and natural sugars, perfect for pre-workout energy.',
//       benefits: ['Heart Health', 'Energy Boost', 'Digestive Health']
//     },
//     {
//       id: 2,
//       name: 'Chicken Breast',
//       category: 'proteins',
//       serving: '3.5 oz (100g)',
//       calories: 165,
//       protein: 31,
//       carbs: 0,
//       fat: 3.6,
//       fiber: 0,
//       sugar: 0,
//       sodium: 74,
//       potassium: 256,
//       vitaminC: 0,
//       description: 'Lean protein source excellent for muscle building and recovery.',
//       benefits: ['Muscle Building', 'Weight Management', 'High Protein']
//     },
//     {
//       id: 3,
//       name: 'Broccoli',
//       category: 'vegetables',
//       serving: '1 cup chopped (91g)',
//       calories: 25,
//       protein: 3,
//       carbs: 5,
//       fat: 0.3,
//       fiber: 2.3,
//       sugar: 1.5,
//       sodium: 33,
//       potassium: 288,
//       vitaminC: 81.2,
//       description: 'Nutrient-dense vegetable packed with vitamins and antioxidants.',
//       benefits: ['Immune Support', 'Cancer Prevention', 'Bone Health']
//     },
//     {
//       id: 4,
//       name: 'Brown Rice',
//       category: 'grains',
//       serving: '1 cup cooked (195g)',
//       calories: 216,
//       protein: 5,
//       carbs: 45,
//       fat: 1.8,
//       fiber: 3.5,
//       sugar: 0.7,
//       sodium: 10,
//       potassium: 84,
//       vitaminC: 0,
//       description: 'Whole grain providing sustained energy and essential nutrients.',
//       benefits: ['Sustained Energy', 'Heart Health', 'Digestive Health']
//     },
//     {
//       id: 5,
//       name: 'Greek Yogurt',
//       category: 'dairy',
//       serving: '1 cup (245g)',
//       calories: 130,
//       protein: 23,
//       carbs: 9,
//       fat: 0.7,
//       fiber: 0,
//       sugar: 9,
//       sodium: 68,
//       potassium: 240,
//       vitaminC: 0,
//       description: 'High-protein dairy product with probiotics for gut health.',
//       benefits: ['High Protein', 'Probiotics', 'Bone Health']
//     },
//   ];

//   // ✅ Fetch from backend
//   useEffect(() => {
//     const fetchFoods = async () => {
//       try {
//         const res = await axios.get('http://localhost:5000/api/foods');
//         console.log("📦 API response:", res.data);
//         if (res.data.length > 0) {
//           setFoods(res.data);
//         } else {
//           setFoods(defaultFoods);
//         }
//       } catch (err) {
//         console.error('Error fetching foods:', err);
//         setFoods(defaultFoods);
//       }
//     };
//     fetchFoods();
//   }, []);

//   useEffect(() => {
//   console.log("📦 Foods in state:", foods);
// }, [foods]);


//   const filteredFoods = foods.filter((food) => {
//   const matchesSearch = food.name.toLowerCase().includes(searchTerm.toLowerCase());
//   const matchesCategory =
//     selectedCategory === "all" ||
//     food.category.toLowerCase() === selectedCategory.toLowerCase();

//   return matchesSearch && matchesCategory;
// });



//   const getCategoryColor = (category: string) => {
//     switch (category) {
//       case 'fruits': return 'bg-red-500/20 text-red-400';
//       case 'vegetables': return 'bg-green-500/20 text-green-400';
//       case 'proteins': return 'bg-blue-500/20 text-blue-400';
//       case 'grains': return 'bg-yellow-500/20 text-yellow-400';
//       case 'dairy': return 'bg-purple-500/20 text-purple-400';
//       default: return 'bg-gray-500/20 text-gray-400';
//     }
//   };

//   return (
//     <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-7xl mx-auto">
//         <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
//           <h1 className="text-4xl font-bold text-white mb-4">Nutrition Database</h1>
//           <p className="text-white/70 text-lg">
//             Comprehensive nutritional information for healthy eating and meal planning
//           </p>
//         </motion.div>

//         {/* 🔍 Search and Filters */}
//         <div className="mb-8 space-y-4">
//           <div className="relative max-w-md mx-auto">
//             <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
//             <input
//               type="text"
//               placeholder="Search foods..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="w-full pl-10 pr-4 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
//             />
//           </div>

//           <div className="flex flex-wrap justify-center gap-2">
//             {categories.map((category) => (
//               <button
//                 key={category.id}
//                 onClick={() => setSelectedCategory(category.id)}
//                 className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
//                   selectedCategory === category.id
//                     ? 'bg-blue-500 text-white'
//                     : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white'
//                 }`}
//               >
//                 {category.name}
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* 🍎 Foods Grid */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
//           {filteredFoods.map((food, index) => (
//             <motion.div
//               key={food.id || food._id}
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: index * 0.1 }}
//               className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300"
//             >
//               <div className="flex items-start justify-between mb-4">
//                 <div className="flex-1">
//                   <h3 className="text-xl font-semibold text-white mb-1">{food.name}</h3>
//                   <p className="text-white/60 text-sm mb-2">{food.serving}</p>
//                   <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(food.category)}`}>
//                     {food.category}
//                   </span>
//                 </div>
//               </div>

//               <p className="text-white/70 text-sm mb-4">{food.description}</p>

//               {/* Macros */}
//               <div className="grid grid-cols-2 gap-4 mb-4">
//                 <div className="bg-white/5 rounded-lg p-3">
//                   <div className="flex items-center mb-2">
//                     <Zap className="w-4 h-4 text-orange-400 mr-2" />
//                     <span className="text-sm font-medium text-white">Calories</span>
//                   </div>
//                   <div className="text-xl font-bold text-orange-400">{food.calories}</div>
//                 </div>
//                 <div className="bg-white/5 rounded-lg p-3">
//                   <div className="flex items-center mb-2">
//                     <Scale className="w-4 h-4 text-blue-400 mr-2" />
//                     <span className="text-sm font-medium text-white">Protein</span>
//                   </div>
//                   <div className="text-xl font-bold text-blue-400">{food.protein}g</div>
//                 </div>
//               </div>

//               {/* Nutrients */}
//               <div className="space-y-2 mb-4">
//                 <div className="flex justify-between text-sm"><span className="text-white/70">Carbohydrates</span><span className="text-white">{food.carbs}g</span></div>
//                 <div className="flex justify-between text-sm"><span className="text-white/70">Fat</span><span className="text-white">{food.fat}g</span></div>
//                 <div className="flex justify-between text-sm"><span className="text-white/70">Fiber</span><span className="text-white">{food.fiber}g</span></div>
//                 <div className="flex justify-between text-sm"><span className="text-white/70">Sugar</span><span className="text-white">{food.sugar}g</span></div>
//                 <div className="flex justify-between text-sm"><span className="text-white/70">Sodium</span><span className="text-white">{food.sodium}mg</span></div>
//                 <div className="flex justify-between text-sm"><span className="text-white/70">Potassium</span><span className="text-white">{food.potassium}mg</span></div>
//                 {food.vitaminC > 0 && (
//                   <div className="flex justify-between text-sm"><span className="text-white/70">Vitamin C</span><span className="text-white">{food.vitaminC}mg</span></div>
//                 )}
//               </div>

//               {/* Benefits */}
//               <div>
//                 <h4 className="text-sm font-medium text-white mb-2">Health Benefits:</h4>
//                 <div className="flex flex-wrap gap-1">
//                   {food.benefits?.map((benefit: string) => (
//                     <span key={benefit} className="px-2 py-1 bg-green-500/20 text-green-400 rounded text-xs">
//                       {benefit}
//                     </span>
//                   ))}
//                 </div>
//               </div>
//             </motion.div>
//           ))}
//         </div>

//         {filteredFoods.length === 0 && (
//           <div className="text-center py-12">
//             <div className="text-white/60 text-lg">No foods found matching your criteria</div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Nutrition;


// import React, { useState, useEffect } from "react";
// import { motion } from "framer-motion";
// import { Search, Zap, Scale } from "lucide-react";
// import axios from "axios";

// interface Food {
//   _id?: string;
//   id?: number;
//   name: string;
//   category: string;
//   serving: string;
//   calories: number;
//   protein: number;
//   carbs: number;
//   fat: number;
//   fiber: number;
//   sugar: number;
//   sodium: number;
//   potassium: number;
//   vitaminC: number;
//   description: string;
//   benefits: string[];
// }

// const Nutrition: React.FC = () => {
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedCategory, setSelectedCategory] = useState("all");
//   const [foods, setFoods] = useState<Food[]>([]);

//   const categories = [
//     { id: "all", name: "All Foods" },
//     { id: "fruits", name: "Fruits" },
//     { id: "vegetables", name: "Vegetables" },
//     { id: "proteins", name: "Proteins" },
//     { id: "grains", name: "Grains" },
//     { id: "dairy", name: "Dairy" },
//   ];

//   const defaultFoods: Food[] = [
//     {
//       id: 1,
//       name: "Banana",
//       category: "fruits",
//       serving: "1 medium (118g)",
//       calories: 105,
//       protein: 1.3,
//       carbs: 27,
//       fat: 0.4,
//       fiber: 3.1,
//       sugar: 14.4,
//       sodium: 1,
//       potassium: 422,
//       vitaminC: 10.3,
//       description: "Rich in potassium and natural sugars, perfect for pre-workout energy.",
//       benefits: ["Heart Health", "Energy Boost", "Digestive Health"],
//     },
//     {
//       id: 2,
//       name: "Chicken Breast",
//       category: "proteins",
//       serving: "3.5 oz (100g)",
//       calories: 165,
//       protein: 31,
//       carbs: 0,
//       fat: 3.6,
//       fiber: 0,
//       sugar: 0,
//       sodium: 74,
//       potassium: 256,
//       vitaminC: 0,
//       description: "Lean protein source excellent for muscle building and recovery.",
//       benefits: ["Muscle Building", "Weight Management", "High Protein"],
//     },
//     {
//       id: 3,
//       name: "Broccoli",
//       category: "vegetables",
//       serving: "1 cup chopped (91g)",
//       calories: 25,
//       protein: 3,
//       carbs: 5,
//       fat: 0.3,
//       fiber: 2.3,
//       sugar: 1.5,
//       sodium: 33,
//       potassium: 288,
//       vitaminC: 81.2,
//       description: "Nutrient-dense vegetable packed with vitamins and antioxidants.",
//       benefits: ["Immune Support", "Cancer Prevention", "Bone Health"],
//     },
//   ];

//   useEffect(() => {
//     const fetchFoods = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/api/foods");
//         if (res.data.length > 0) {
//           setFoods(res.data);
//         } else {
//           setFoods(defaultFoods);
//         }
//       } catch (err) {
//         console.error("Error fetching foods:", err);
//         setFoods(defaultFoods);
//       }
//     };
//     fetchFoods();
//   }, []);

//   const filteredFoods = foods.filter((food) => {
//     const matchesSearch = food.name.toLowerCase().includes(searchTerm.toLowerCase());
//     const matchesCategory =
//       selectedCategory === "all" ||
//       food.category.toLowerCase() === selectedCategory.toLowerCase();
//     return matchesSearch && matchesCategory;
//   });

//   const getCategoryColor = (category: string) => {
//     switch (category) {
//       case "fruits":
//         return "bg-red-500/20 text-red-400";
//       case "vegetables":
//         return "bg-green-500/20 text-green-400";
//       case "proteins":
//         return "bg-blue-500/20 text-blue-400";
//       case "grains":
//         return "bg-yellow-500/20 text-yellow-400";
//       case "dairy":
//         return "bg-purple-500/20 text-purple-400";
//       default:
//         return "bg-gray-500/20 text-gray-400";
//     }
//   };

//   return (
//     <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-7xl mx-auto">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="text-center mb-12"
//         >
//           <h1 className="text-4xl font-bold text-white mb-4">Nutrition Database</h1>
//           <p className="text-white/70 text-lg">
//             Comprehensive nutritional information for healthy eating and meal planning
//           </p>
//         </motion.div>

//         {/* 🔍 Search & Filters */}
//         <div className="mb-8 space-y-4">
//           <div className="relative max-w-md mx-auto">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
//             <input
//               type="text"
//               placeholder="Search foods..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
//             />
//           </div>

//           <div className="flex flex-wrap justify-center gap-2">
//             {categories.map((category) => (
//               <button
//                 key={category.id}
//                 onClick={() => setSelectedCategory(category.id)}
//                 className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
//                   selectedCategory === category.id
//                     ? "bg-blue-500 text-white"
//                     : "bg-white/10 text-white/70 hover:bg-white/20 hover:text-white"
//                 }`}
//               >
//                 {category.name}
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* 🍎 Foods Grid */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
//           {filteredFoods.map((food, index) => (
//             <motion.div
//               key={food._id || food.id}
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: index * 0.1 }}
//               className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300"
//             >
//               <div className="flex items-start justify-between mb-4">
//                 <div className="flex-1">
//                   <h3 className="text-xl font-semibold text-white mb-1">{food.name}</h3>
//                   <p className="text-white/60 text-sm mb-2">{food.serving}</p>
//                   <span
//                     className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(
//                       food.category
//                     )}`}
//                   >
//                     {food.category}
//                   </span>
//                 </div>
//               </div>

//               <p className="text-white/70 text-sm mb-4">{food.description}</p>

//               {/* Macros */}
//               <div className="grid grid-cols-2 gap-4 mb-4">
//                 <div className="bg-white/5 rounded-lg p-3">
//                   <div className="flex items-center mb-2">
//                     <Zap className="w-4 h-4 text-orange-400 mr-2" />
//                     <span className="text-sm font-medium text-white">Calories</span>
//                   </div>
//                   <div className="text-xl font-bold text-orange-400">{food.calories}</div>
//                 </div>
//                 <div className="bg-white/5 rounded-lg p-3">
//                   <div className="flex items-center mb-2">
//                     <Scale className="w-4 h-4 text-blue-400 mr-2" />
//                     <span className="text-sm font-medium text-white">Protein</span>
//                   </div>
//                   <div className="text-xl font-bold text-blue-400">{food.protein}g</div>
//                 </div>
//               </div>

//               {/* Nutrients */}
//               <div className="space-y-2 mb-4">
//                 <div className="flex justify-between text-sm">
//                   <span className="text-white/70">Carbohydrates</span>
//                   <span className="text-white">{food.carbs}g</span>
//                 </div>
//                 <div className="flex justify-between text-sm">
//                   <span className="text-white/70">Fat</span>
//                   <span className="text-white">{food.fat}g</span>
//                 </div>
//                 <div className="flex justify-between text-sm">
//                   <span className="text-white/70">Fiber</span>
//                   <span className="text-white">{food.fiber}g</span>
//                 </div>
//                 <div className="flex justify-between text-sm">
//                   <span className="text-white/70">Sugar</span>
//                   <span className="text-white">{food.sugar}g</span>
//                 </div>
//                 <div className="flex justify-between text-sm">
//                   <span className="text-white/70">Sodium</span>
//                   <span className="text-white">{food.sodium}mg</span>
//                 </div>
//                 <div className="flex justify-between text-sm">
//                   <span className="text-white/70">Potassium</span>
//                   <span className="text-white">{food.potassium}mg</span>
//                 </div>
//                 {food.vitaminC > 0 && (
//                   <div className="flex justify-between text-sm">
//                     <span className="text-white/70">Vitamin C</span>
//                     <span className="text-white">{food.vitaminC}mg</span>
//                   </div>
//                 )}
//               </div>

//               {/* Benefits */}
//               <div>
//                 <h4 className="text-sm font-medium text-white mb-2">Health Benefits:</h4>
//                 <div className="flex flex-wrap gap-1">
//                   {food.benefits?.map((benefit) => (
//                     <span
//                       key={benefit}
//                       className="px-2 py-1 bg-green-500/20 text-green-400 rounded text-xs"
//                     >
//                       {benefit}
//                     </span>
//                   ))}
//                 </div>
//               </div>
//             </motion.div>
//           ))}
//         </div>

//         {filteredFoods.length === 0 && (
//           <div className="text-center py-12">
//             <div className="text-white/60 text-lg">
//               No foods found matching your criteria
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Nutrition;
