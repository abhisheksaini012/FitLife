import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calculator, TrendingUp, AlertCircle, CheckCircle, Scale, Ruler } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const BMICalculator = () => {
  const { user } = useAuth();
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [unit, setUnit] = useState('metric');
  const [bmi, setBmi] = useState<number | null>(null);
  const [category, setCategory] = useState('');
  const [recommendations, setRecommendations] = useState<string[]>([]);

  // Pre-fill with user data if available
  useEffect(() => {
    if (user) {
      setWeight(user.weight.toString());
      setHeight(user.height.toString());
      setUnit(user.weightUnit === 'kg' && user.heightUnit === 'cm' ? 'metric' : 'imperial');
    }
  }, [user]);

  const calculateBMI = () => {
    if (!weight || !height) return;

    let weightKg = parseFloat(weight);
    let heightM = parseFloat(height);

    if (unit === 'imperial') {
      weightKg = weightKg * 0.453592; // pounds to kg
      heightM = heightM * 0.0254; // inches to meters
    } else {
      heightM = heightM / 100; // cm to meters
    }

    const bmiValue = weightKg / (heightM * heightM);
    setBmi(bmiValue);

    let cat = '';
    let recs: string[] = [];

    if (bmiValue < 18.5) {
      cat = 'Underweight';
      recs = [
        'Consider increasing caloric intake with nutrient-dense foods',
        'Focus on strength training to build muscle mass',
        'Consult with a healthcare provider or nutritionist',
        'Include healthy fats like avocados, nuts, and olive oil'
      ];
    } else if (bmiValue >= 18.5 && bmiValue < 25) {
      cat = 'Normal weight';
      recs = [
        'Maintain current healthy lifestyle habits',
        'Continue regular exercise and balanced nutrition',
        'Monitor weight periodically',
        'Focus on overall health rather than just weight'
      ];
    } else if (bmiValue >= 25 && bmiValue < 30) {
      cat = 'Overweight';
      recs = [
        'Consider creating a moderate caloric deficit',
        'Increase physical activity with cardio and strength training',
        'Focus on portion control and nutrient-dense foods',
        'Aim for 1-2 pounds of weight loss per week'
      ];
    } else {
      cat = 'Obese';
      recs = [
        'Consult with healthcare provider for personalized plan',
        'Focus on gradual, sustainable lifestyle changes',
        'Consider working with a registered dietitian',
        'Incorporate both cardio and strength training'
      ];
    }

    setCategory(cat);
    setRecommendations(recs);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Underweight': return 'text-blue-400 bg-blue-500/20';
      case 'Normal weight': return 'text-green-400 bg-green-500/20';
      case 'Overweight': return 'text-yellow-400 bg-yellow-500/20';
      case 'Obese': return 'text-red-400 bg-red-500/20';
      default: return 'text-gray-400 bg-gray-500/20';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Underweight': return AlertCircle;
      case 'Normal weight': return CheckCircle;
      case 'Overweight': return AlertCircle;
      case 'Obese': return AlertCircle;
      default: return Calculator;
    }
  };

  const bmiRanges = [
    { range: 'Under 18.5', category: 'Underweight', color: 'bg-blue-500' },
    { range: '18.5 - 24.9', category: 'Normal weight', color: 'bg-green-500' },
    { range: '25.0 - 29.9', category: 'Overweight', color: 'bg-yellow-500' },
    { range: '30.0+', category: 'Obese', color: 'bg-red-500' }
  ];

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-white mb-4">BMI Calculator</h1>
          <p className="text-white/70 text-lg">
            Calculate your Body Mass Index and get personalized health recommendations
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Calculator */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20"
          >
            <div className="flex items-center mb-6">
              <Calculator className="w-6 h-6 text-blue-400 mr-3" />
              <h2 className="text-xl font-semibold text-white">Calculate Your BMI</h2>
            </div>

            {/* Unit Toggle */}
            <div className="mb-6">
              <div className="flex bg-white/10 rounded-lg p-1">
                <button
                  onClick={() => setUnit('metric')}
                  className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all duration-200 ${
                    unit === 'metric'
                      ? 'bg-blue-500 text-white'
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  Metric (kg/cm)
                </button>
                <button
                  onClick={() => setUnit('imperial')}
                  className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all duration-200 ${
                    unit === 'imperial'
                      ? 'bg-blue-500 text-white'
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  Imperial (lbs/in)
                </button>
              </div>
            </div>

            {/* Input Fields */}
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  <Scale className="w-4 h-4 inline mr-2" />
                  Weight ({unit === 'metric' ? 'kg' : 'lbs'})
                </label>
                <input
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder={`Enter weight in ${unit === 'metric' ? 'kilograms' : 'pounds'}`}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  <Ruler className="w-4 h-4 inline mr-2" />
                  Height ({unit === 'metric' ? 'cm' : 'inches'})
                </label>
                <input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  placeholder={`Enter height in ${unit === 'metric' ? 'centimeters' : 'inches'}`}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <button
              onClick={calculateBMI}
              disabled={!weight || !height}
              className="w-full py-3 bg-gradient-to-r from-blue-500 to-green-500 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-green-600 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
            >
              Calculate BMI
            </button>
          </motion.div>

          {/* Results */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-6"
          >
            {bmi && (
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
                <div className="text-center mb-4">
                  <h3 className="text-lg font-medium text-white mb-2">Your BMI Result</h3>
                  <div className="text-4xl font-bold text-blue-400 mb-2">{bmi.toFixed(1)}</div>
                  <div className="flex items-center justify-center">
                    {React.createElement(getCategoryIcon(category), {
                      className: `w-5 h-5 mr-2 ${getCategoryColor(category).split(' ')[0]}`
                    })}
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(category)}`}>
                      {category}
                    </span>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-white mb-3">Recommendations:</h4>
                  <ul className="space-y-2">
                    {recommendations.map((rec, index) => (
                      <li key={index} className="text-sm text-white/70 flex items-start">
                        <span className="text-blue-400 mr-2 mt-1">•</span>
                        {rec}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* BMI Chart */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
              <h3 className="text-lg font-medium text-white mb-4">BMI Categories</h3>
              <div className="space-y-3">
                {bmiRanges.map((range) => (
                  <div key={range.category} className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className={`w-4 h-4 rounded-full ${range.color} mr-3`}></div>
                      <span className="text-sm text-white">{range.category}</span>
                    </div>
                    <span className="text-sm text-white/70">{range.range}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-white/20">
                <p className="text-xs text-white/60">
                  Note: BMI is a screening tool and may not reflect body composition in athletes or individuals with high muscle mass.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default BMICalculator;