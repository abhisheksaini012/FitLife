import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Target, TrendingUp, Calendar, Search, Trash2, Apple } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface FoodEntry {
  id: string;
  name: string;
  calories: number;
  serving: string;
  time: string;
  category: 'breakfast' | 'lunch' | 'dinner' | 'snacks';
}

const CalorieTracker = () => {
  const { user, updateProfile } = useAuth();
  const [dailyGoal, setDailyGoal] = useState(user?.dailyCalorieGoal || 2000);
  const [foodEntries, setFoodEntries] = useState<FoodEntry[]>([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [showAddFood, setShowAddFood] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'breakfast' | 'lunch' | 'dinner' | 'snacks'>('breakfast');

  // Sample food database
  const defaultFoods = [
    { name: 'Banana', calories: 105, serving: '1 medium' },
    { name: 'Apple', calories: 95, serving: '1 medium' },
    { name: 'Oatmeal', calories: 150, serving: '1 cup cooked' },
    { name: 'Chicken Breast', calories: 165, serving: '100g' },
    { name: 'Brown Rice', calories: 216, serving: '1 cup cooked' },
    { name: 'Greek Yogurt', calories: 130, serving: '1 cup' },
    { name: 'Avocado', calories: 234, serving: '1 medium' },
    { name: 'Salmon', calories: 208, serving: '100g' },
    { name: 'Broccoli', calories: 25, serving: '1 cup chopped' },
    { name: 'Spinach', calories: 7, serving: '1 cup raw' },
    { name: 'Eggs', calories: 155, serving: '2 large' },
    { name: 'Almonds', calories: 161, serving: '1 oz (23 nuts)' },
    { name: 'Sweet Potato', calories: 112, serving: '1 medium baked' },
    { name: 'Quinoa', calories: 222, serving: '1 cup cooked' },
    { name: 'Tuna', calories: 179, serving: '100g' }
  ];
  // ✅ Food database state (starts with defaultFoods)
  const [foodDatabase, setFoodDatabase] = useState(defaultFoods);

  // ✅ Fetch from backend (MongoDB API), else keep default
  useEffect(() => {
    fetch("http://localhost:5000/api/foods")
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setFoodDatabase(data);
        } else {
          setFoodDatabase(defaultFoods); // fallback
        }
      })
      .catch(err => {
        console.error("Error fetching foods, using defaults:", err);
        setFoodDatabase(defaultFoods);
      });
  }, []);

  // ✅ Now filteredFoods will use either DB or default
  const filteredFoods = foodDatabase.filter(food =>
    food.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addFoodEntry = (food: { name: string; calories: number; serving: string }) => {
    const newEntry: FoodEntry = {
      id: Date.now().toString(),
      name: food.name,
      calories: food.calories,
      serving: food.serving,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      category: selectedCategory
    };
    setFoodEntries([...foodEntries, newEntry]);
    setShowAddFood(false);
    setSearchTerm('');
  };

  const removeFoodEntry = (id: string) => {
    setFoodEntries(foodEntries.filter(entry => entry.id !== id));
  };

  const totalCalories = foodEntries.reduce((sum, entry) => sum + entry.calories, 0);
  const remainingCalories = dailyGoal - totalCalories;
  const progressPercentage = Math.min((totalCalories / dailyGoal) * 100, 100);

  const categories = [
    { id: 'breakfast', name: 'Breakfast', icon: '🌅' },
    { id: 'lunch', name: 'Lunch', icon: '☀️' },
    { id: 'dinner', name: 'Dinner', icon: '🌙' },
    { id: 'snacks', name: 'Snacks', icon: '🍎' }
  ] as const;

  const getCategoryEntries = (category: string) => {
    return foodEntries.filter(entry => entry.category === category);
  };

  const getCategoryCalories = (category: string) => {
    return getCategoryEntries(category).reduce((sum, entry) => sum + entry.calories, 0);
  };

  // Update user's daily calorie goal when changed
  const handleGoalChange = (newGoal: number) => {
    setDailyGoal(newGoal);
    if (user) {
      updateProfile({ dailyCalorieGoal: newGoal });
    }
  };

  // Update dailyGoal when user changes
  useEffect(() => {
    if (user) {
      setDailyGoal(user.dailyCalorieGoal);
    }
  }, [user]);

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-white mb-4">Calorie Tracker</h1>
          <p className="text-white/70 text-lg">
            Track your daily calorie intake and monitor your nutrition goals
          </p>
        </motion.div>

        {/* Date and Goal Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20"
          >
            <div className="flex items-center mb-4">
              <Calendar className="w-5 h-5 text-blue-400 mr-2" />
              <h3 className="text-lg font-semibold text-white">Date</h3>
            </div>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20"
          >
            <div className="flex items-center mb-4">
              <Target className="w-5 h-5 text-green-400 mr-2" />
              <h3 className="text-lg font-semibold text-white">Daily Goal</h3>
            </div>
            <input
              type="number"
              value={dailyGoal}
              onChange={(e) => handleGoalChange(parseInt(e.target.value))}
              className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Enter daily calorie goal"
            />
          </motion.div>
        </div>

        {/* Progress Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 mb-8"
        >
          <h3 className="text-xl font-semibold text-white mb-4">Today's Progress</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400 mb-1">{totalCalories}</div>
              <div className="text-white/70 text-sm">Consumed</div>
            </div>
            <div className="text-center">
              <div className={`text-3xl font-bold mb-1 ${remainingCalories >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {Math.abs(remainingCalories)}
              </div>
              <div className="text-white/70 text-sm">
                {remainingCalories >= 0 ? 'Remaining' : 'Over Goal'}
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-400 mb-1">{dailyGoal}</div>
              <div className="text-white/70 text-sm">Goal</div>
            </div>
          </div>
          
          <div className="mt-6">
            <div className="flex justify-between text-sm text-white/70 mb-2">
              <span>Progress</span>
              <span>{progressPercentage.toFixed(1)}%</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-3">
              <div
                className={`h-3 rounded-full transition-all duration-300 ${
                  progressPercentage <= 100 ? 'bg-gradient-to-r from-blue-500 to-green-500' : 'bg-gradient-to-r from-orange-500 to-red-500'
                }`}
                style={{ width: `${Math.min(progressPercentage, 100)}%` }}
              ></div>
            </div>
          </div>
        </motion.div>

        {/* Food Categories */}
        <div className="space-y-6">
          {categories.map((category, index) => {
            const categoryEntries = getCategoryEntries(category.id);
            const categoryCalories = getCategoryCalories(category.id);
            
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">{category.icon}</span>
                    <h3 className="text-xl font-semibold text-white">{category.name}</h3>
                    <span className="ml-3 px-2 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm">
                      {categoryCalories} cal
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedCategory(category.id);
                      setShowAddFood(true);
                    }}
                    className="flex items-center px-3 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    Add Food
                  </button>
                </div>

                {categoryEntries.length > 0 ? (
                  <div className="space-y-2">
                    {categoryEntries.map((entry) => (
                      <div
                        key={entry.id}
                        className="flex items-center justify-between p-3 bg-white/5 rounded-lg"
                      >
                        <div className="flex-1">
                          <div className="font-medium text-white">{entry.name}</div>
                          <div className="text-sm text-white/70">
                            {entry.serving} • {entry.time}
                          </div>
                        </div>
                        <div className="flex items-center">
                          <span className="text-orange-400 font-semibold mr-3">
                            {entry.calories} cal
                          </span>
                          <button
                            onClick={() => removeFoodEntry(entry.id)}
                            className="text-red-400 hover:text-red-300 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-white/60">
                    No foods logged for {category.name.toLowerCase()} yet
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Add Food Modal */}
        {showAddFood && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-slate-900 rounded-xl p-6 max-w-md w-full max-h-[80vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-white">
                  Add to {categories.find(c => c.id === selectedCategory)?.name}
                </h3>
                <button
                  onClick={() => setShowAddFood(false)}
                  className="text-white/70 hover:text-white"
                >
                  ✕
                </button>
              </div>

              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search foods..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="space-y-2 max-h-60 overflow-y-auto">
                {filteredFoods.map((food) => (
                  <button
                    key={food.name}
                    onClick={() => addFoodEntry(food)}
                    className="w-full text-left p-3 bg-white/5 hover:bg-white/10 rounded-lg transition-colors"
                  >
                    <div className="font-medium text-white">{food.name}</div>
                    <div className="text-sm text-white/70">
                      {food.serving} • {food.calories} calories
                    </div>
                  </button>
                ))}
              </div>

              {filteredFoods.length === 0 && (
                <div className="text-center py-8 text-white/60">
                  No foods found matching "{searchTerm}"
                </div>
              )}
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CalorieTracker;