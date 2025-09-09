import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Clock, Zap, Target, PlayCircle } from 'lucide-react';

const Workouts = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Workouts' },
    { id: 'strength', name: 'Strength' },
    { id: 'cardio', name: 'Cardio' },
    { id: 'flexibility', name: 'Flexibility' },
    { id: 'hiit', name: 'HIIT' }
  ];

  const workouts = [
    {
      id: 1,
      name: 'Push-up',
      category: 'strength',
      duration: '30 seconds',
      difficulty: 'Beginner',
      calories: 8,
      description: 'Classic bodyweight exercise targeting chest, shoulders, and triceps.',
      instructions: [
        'Start in a plank position with hands shoulder-width apart',
        'Lower your body until chest nearly touches the ground',
        'Push back up to starting position',
        'Keep your core tight throughout the movement'
      ],
      muscles: ['Chest', 'Shoulders', 'Triceps', 'Core']
    },
    {
      id: 2,
      name: 'Jumping Jacks',
      category: 'cardio',
      duration: '1 minute',
      difficulty: 'Beginner',
      calories: 12,
      description: 'Full-body cardiovascular exercise that increases heart rate.',
      instructions: [
        'Stand with feet together, arms at your sides',
        'Jump while spreading legs shoulder-width apart',
        'Simultaneously raise arms overhead',
        'Jump back to starting position',
        'Maintain a steady rhythm'
      ],
      muscles: ['Full Body', 'Cardiovascular System']
    },
    {
      id: 3,
      name: 'Burpees',
      category: 'hiit',
      duration: '45 seconds',
      difficulty: 'Advanced',
      calories: 15,
      description: 'High-intensity full-body exercise combining squat, plank, and jump.',
      instructions: [
        'Start in standing position',
        'Drop into squat, place hands on ground',
        'Jump feet back into plank position',
        'Do a push-up (optional)',
        'Jump feet back to squat position',
        'Jump up with arms overhead'
      ],
      muscles: ['Full Body', 'Core', 'Legs', 'Arms']
    },
    {
      id: 4,
      name: 'Plank',
      category: 'strength',
      duration: '60 seconds',
      difficulty: 'Intermediate',
      calories: 5,
      description: 'Isometric core exercise that builds stability and strength.',
      instructions: [
        'Start in push-up position',
        'Lower to forearms, elbows under shoulders',
        'Keep body in straight line from head to heels',
        'Engage core and glutes',
        'Hold position, breathing steadily'
      ],
      muscles: ['Core', 'Shoulders', 'Back']
    },
    {
      id: 5,
      name: 'Mountain Climbers',
      category: 'cardio',
      duration: '30 seconds',
      difficulty: 'Intermediate',
      calories: 10,
      description: 'Dynamic exercise that combines cardio with core strengthening.',
      instructions: [
        'Start in plank position',
        'Bring right knee toward chest',
        'Quickly switch legs, bringing left knee forward',
        'Continue alternating legs rapidly',
        'Keep hips level and core engaged'
      ],
      muscles: ['Core', 'Shoulders', 'Legs']
    },
    {
      id: 6,
      name: 'Child\'s Pose',
      category: 'flexibility',
      duration: '2 minutes',
      difficulty: 'Beginner',
      calories: 2,
      description: 'Relaxing yoga pose that stretches the back and shoulders.',
      instructions: [
        'Kneel on the floor with toes together',
        'Spread knees hip-width apart',
        'Sit back on your heels',
        'Fold forward, extending arms in front',
        'Rest forehead on the ground, breathe deeply'
      ],
      muscles: ['Back', 'Shoulders', 'Hips']
    }
  ];

  const filteredWorkouts = workouts.filter(workout => {
    const matchesSearch = workout.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || workout.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'text-green-400 bg-green-500/20';
      case 'Intermediate': return 'text-yellow-400 bg-yellow-500/20';
      case 'Advanced': return 'text-red-400 bg-red-500/20';
      default: return 'text-gray-400 bg-gray-500/20';
    }
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-white mb-4">Workout Library</h1>
          <p className="text-white/70 text-lg">
            Discover effective exercises with detailed instructions and proper form guidance
          </p>
        </motion.div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search workouts..."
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
                    ? 'bg-blue-500 text-white'
                    : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Workouts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredWorkouts.map((workout, index) => (
            <motion.div
              key={workout.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white mb-2">{workout.name}</h3>
                  <p className="text-white/70 text-sm mb-3">{workout.description}</p>
                </div>
                <PlayCircle className="w-8 h-8 text-blue-400 group-hover:text-blue-300 transition-colors" />
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(workout.difficulty)}`}>
                  {workout.difficulty}
                </span>
                <span className="px-2 py-1 rounded-full text-xs font-medium text-blue-400 bg-blue-500/20">
                  {workout.category}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="text-center">
                  <Clock className="w-5 h-5 text-gray-400 mx-auto mb-1" />
                  <div className="text-xs text-white/70">{workout.duration}</div>
                </div>
                <div className="text-center">
                  <Zap className="w-5 h-5 text-gray-400 mx-auto mb-1" />
                  <div className="text-xs text-white/70">{workout.calories} cal</div>
                </div>
                <div className="text-center">
                  <Target className="w-5 h-5 text-gray-400 mx-auto mb-1" />
                  <div className="text-xs text-white/70">{workout.muscles.length} muscles</div>
                </div>
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-medium text-white mb-2">Target Muscles:</h4>
                <div className="flex flex-wrap gap-1">
                  {workout.muscles.map((muscle) => (
                    <span
                      key={muscle}
                      className="px-2 py-1 bg-white/10 rounded text-xs text-white/80"
                    >
                      {muscle}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-white mb-2">Instructions:</h4>
                <ul className="space-y-1">
                  {workout.instructions.slice(0, 2).map((instruction, idx) => (
                    <li key={idx} className="text-xs text-white/70 flex items-start">
                      <span className="text-blue-400 mr-2">{idx + 1}.</span>
                      {instruction}
                    </li>
                  ))}
                  {workout.instructions.length > 2 && (
                    <li className="text-xs text-blue-400">
                      +{workout.instructions.length - 2} more steps...
                    </li>
                  )}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredWorkouts.length === 0 && (
          <div className="text-center py-12">
            <div className="text-white/60 text-lg">No workouts found matching your criteria</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Workouts;