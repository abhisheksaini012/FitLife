import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Edit3, Save, X, Target, Activity, Scale, Ruler } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface UserProfileProps {
  isOpen: boolean;
  onClose: () => void;
}

const UserProfile: React.FC<UserProfileProps> = ({ isOpen, onClose }) => {
  const { user, updateProfile, logout } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(user || {});

  if (!isOpen || !user) return null;

  const handleSave = () => {
    updateProfile(editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData(user);
    setIsEditing(false);
  };

  const goals = [
    { id: 'lose', name: 'Lose Weight', icon: '📉' },
    { id: 'gain', name: 'Gain Weight', icon: '📈' },
    { id: 'maintain', name: 'Maintain Weight', icon: '⚖️' }
  ];

  const activityLevels = [
    { id: 'sedentary', name: 'Sedentary' },
    { id: 'light', name: 'Light' },
    { id: 'moderate', name: 'Moderate' },
    { id: 'active', name: 'Active' },
    { id: 'very_active', name: 'Very Active' }
  ];

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-slate-900/95 backdrop-blur-md rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-white/20"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center mr-4">
              <User className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">{user.name}</h2>
              <p className="text-white/70">{user.email}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className="p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                <Edit3 className="w-5 h-5" />
              </button>
            ) : (
              <>
                <button
                  onClick={handleSave}
                  className="p-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                >
                  <Save className="w-5 h-5" />
                </button>
                <button
                  onClick={handleCancel}
                  className="p-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </>
            )}
            <button
              onClick={onClose}
              className="p-2 text-white/70 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Personal Information */}
          <div className="bg-white/10 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-white mb-4">Personal Information</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-white/70 mb-1">Age</label>
                {isEditing ? (
                  <input
                    type="number"
                    value={editData.age || ''}
                    onChange={(e) => setEditData({ ...editData, age: parseInt(e.target.value) })}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                ) : (
                  <div className="text-white">{user.age} years</div>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-white/70 mb-1">Gender</label>
                {isEditing ? (
                  <select
                    value={editData.gender || ''}
                    onChange={(e) => setEditData({ ...editData, gender: e.target.value as any })}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                ) : (
                  <div className="text-white capitalize">{user.gender}</div>
                )}
              </div>
            </div>
          </div>

          {/* Physical Stats */}
          <div className="bg-white/10 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-white mb-4">Physical Stats</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-white/70 mb-1">
                  <Ruler className="w-4 h-4 inline mr-1" />
                  Height
                </label>
                {isEditing ? (
                  <div className="flex space-x-2">
                    <input
                      type="number"
                      value={editData.height || ''}
                      onChange={(e) => setEditData({ ...editData, height: parseFloat(e.target.value) })}
                      className="flex-1 px-3 py-2 bg-white/10 border border-white/20 rounded text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <select
                      value={editData.heightUnit || 'cm'}
                      onChange={(e) => setEditData({ ...editData, heightUnit: e.target.value as any })}
                      className="px-3 py-2 bg-white/10 border border-white/20 rounded text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="cm">cm</option>
                      <option value="ft">ft</option>
                    </select>
                  </div>
                ) : (
                  <div className="text-white">{user.height} {user.heightUnit}</div>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-white/70 mb-1">
                  <Scale className="w-4 h-4 inline mr-1" />
                  Weight
                </label>
                {isEditing ? (
                  <div className="flex space-x-2">
                    <input
                      type="number"
                      value={editData.weight || ''}
                      onChange={(e) => setEditData({ ...editData, weight: parseFloat(e.target.value) })}
                      className="flex-1 px-3 py-2 bg-white/10 border border-white/20 rounded text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <select
                      value={editData.weightUnit || 'kg'}
                      onChange={(e) => setEditData({ ...editData, weightUnit: e.target.value as any })}
                      className="px-3 py-2 bg-white/10 border border-white/20 rounded text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="kg">kg</option>
                      <option value="lbs">lbs</option>
                    </select>
                  </div>
                ) : (
                  <div className="text-white">{user.weight} {user.weightUnit}</div>
                )}
              </div>
            </div>
          </div>

          {/* Fitness Goals */}
          <div className="bg-white/10 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-white mb-4">
              <Target className="w-5 h-5 inline mr-2" />
              Fitness Goals
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-white/70 mb-1">Goal</label>
                {isEditing ? (
                  <div className="space-y-2">
                    {goals.map((goal) => (
                      <button
                        key={goal.id}
                        type="button"
                        onClick={() => setEditData({ ...editData, goal: goal.id as any })}
                        className={`w-full p-2 rounded border text-left transition-colors ${
                          editData.goal === goal.id
                            ? 'border-blue-500 bg-blue-500/20'
                            : 'border-white/20 bg-white/5 hover:bg-white/10'
                        }`}
                      >
                        <span className="mr-2">{goal.icon}</span>
                        <span className="text-white text-sm">{goal.name}</span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="text-white">
                    {goals.find(g => g.id === user.goal)?.icon} {goals.find(g => g.id === user.goal)?.name}
                  </div>
                )}
              </div>
              {user.targetWeight && (
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-1">Target Weight</label>
                  {isEditing ? (
                    <input
                      type="number"
                      value={editData.targetWeight || ''}
                      onChange={(e) => setEditData({ ...editData, targetWeight: parseFloat(e.target.value) })}
                      className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  ) : (
                    <div className="text-white">{user.targetWeight} {user.weightUnit}</div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Activity Level */}
          <div className="bg-white/10 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-white mb-4">
              <Activity className="w-5 h-5 inline mr-2" />
              Activity Level
            </h3>
            <div>
              {isEditing ? (
                <div className="space-y-2">
                  {activityLevels.map((level) => (
                    <button
                      key={level.id}
                      type="button"
                      onClick={() => setEditData({ ...editData, activityLevel: level.id as any })}
                      className={`w-full p-2 rounded border text-left transition-colors ${
                        editData.activityLevel === level.id
                          ? 'border-blue-500 bg-blue-500/20'
                          : 'border-white/20 bg-white/5 hover:bg-white/10'
                      }`}
                    >
                      <span className="text-white text-sm">{level.name}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="text-white">
                  {activityLevels.find(l => l.id === user.activityLevel)?.name}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Daily Calorie Goal */}
        <div className="mt-6 bg-gradient-to-r from-blue-500/20 to-green-500/20 rounded-lg p-4 border border-blue-500/30">
          <h3 className="text-lg font-semibold text-white mb-2">Daily Calorie Goal</h3>
          <div className="text-3xl font-bold text-blue-400">{user.dailyCalorieGoal} calories</div>
          <p className="text-white/70 text-sm mt-1">
            Based on your profile and fitness goals
          </p>
        </div>

        {/* Account Actions */}
        <div className="mt-6 pt-6 border-t border-white/20">
          <button
            onClick={logout}
            className="w-full py-3 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 transition-colors"
          >
            Sign Out
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default UserProfile;