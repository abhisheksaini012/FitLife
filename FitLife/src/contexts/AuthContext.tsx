import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  height: number;
  weight: number;
  heightUnit: 'cm' | 'ft';
  weightUnit: 'kg' | 'lbs';
  goal: 'lose' | 'gain' | 'maintain';
  targetWeight?: number;
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
  age: number;
  gender: 'male' | 'female' | 'other';
  createdAt: string;
  dailyCalorieGoal: number;
}

interface AuthContextType {
  user: UserProfile | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (userData: RegisterData) => Promise<boolean>;
  logout: () => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  isLoading: boolean;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  height: number;
  weight: number;
  heightUnit: 'cm' | 'ft';
  weightUnit: 'kg' | 'lbs';
  goal: 'lose' | 'gain' | 'maintain';
  targetWeight?: number;
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
  age: number;
  gender: 'male' | 'female' | 'other';
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Calculate daily calorie goal based on user data
  const calculateDailyCalorieGoal = (userData: Partial<UserProfile>): number => {
    if (!userData.weight || !userData.height || !userData.age || !userData.gender) {
      return 2000; // Default value
    }

    let weight = userData.weight;
    let height = userData.height;

    // Convert to metric if needed
    if (userData.weightUnit === 'lbs') {
      weight = weight * 0.453592;
    }
    if (userData.heightUnit === 'ft') {
      height = height * 30.48;
    }

    // Calculate BMR using Mifflin-St Jeor Equation
    let bmr: number;
    if (userData.gender === 'male') {
      bmr = 10 * weight + 6.25 * height - 5 * userData.age + 5;
    } else {
      bmr = 10 * weight + 6.25 * height - 5 * userData.age - 161;
    }

    // Apply activity level multiplier
    const activityMultipliers = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      very_active: 1.9
    };

    const tdee = bmr * (activityMultipliers[userData.activityLevel || 'moderate']);

    // Adjust based on goal
    switch (userData.goal) {
      case 'lose':
        return Math.round(tdee - 500); // 500 calorie deficit for 1lb/week loss
      case 'gain':
        return Math.round(tdee + 500); // 500 calorie surplus for 1lb/week gain
      default:
        return Math.round(tdee);
    }
  };

  useEffect(() => {
    // Check for existing user session
    const savedUser = localStorage.getItem('fitlife_user');
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser);
        setUser(userData);
      } catch (error) {
        console.error('Error parsing saved user data:', error);
        localStorage.removeItem('fitlife_user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      setIsLoading(true);
      
      // Get users from localStorage (in a real app, this would be an API call)
      const users = JSON.parse(localStorage.getItem('fitlife_users') || '[]');
      const user = users.find((u: any) => u.email === email);
      
      if (!user) {
        return false;
      }

      // In a real app, you'd hash and compare passwords properly
      if (user.password !== password) {
        return false;
      }

      // Remove password from user object before storing
      const { password: _, ...userWithoutPassword } = user;
      setUser(userWithoutPassword);
      localStorage.setItem('fitlife_user', JSON.stringify(userWithoutPassword));
      
      return true;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (userData: RegisterData): Promise<boolean> => {
    try {
      setIsLoading(true);
      
      // Get existing users
      const users = JSON.parse(localStorage.getItem('fitlife_users') || '[]');
      
      // Check if user already exists
      if (users.find((u: any) => u.email === userData.email)) {
        return false;
      }

      // Calculate daily calorie goal
      const dailyCalorieGoal = calculateDailyCalorieGoal(userData);

      // Create new user
      const newUser: UserProfile & { password: string } = {
        id: Date.now().toString(),
        ...userData,
        createdAt: new Date().toISOString(),
        dailyCalorieGoal
      };

      // Save to users array
      users.push(newUser);
      localStorage.setItem('fitlife_users', JSON.stringify(users));

      // Set current user (without password)
      const { password: _, ...userWithoutPassword } = newUser;
      setUser(userWithoutPassword);
      localStorage.setItem('fitlife_user', JSON.stringify(userWithoutPassword));
      
      return true;
    } catch (error) {
      console.error('Registration error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('fitlife_user');
  };

  const updateProfile = (updates: Partial<UserProfile>) => {
    if (!user) return;

    const updatedUser = { ...user, ...updates };
    
    // Recalculate daily calorie goal if relevant fields changed
    if (updates.weight || updates.height || updates.age || updates.goal || updates.activityLevel) {
      updatedUser.dailyCalorieGoal = calculateDailyCalorieGoal(updatedUser);
    }

    setUser(updatedUser);
    localStorage.setItem('fitlife_user', JSON.stringify(updatedUser));

    // Update in users array as well
    const users = JSON.parse(localStorage.getItem('fitlife_users') || '[]');
    const userIndex = users.findIndex((u: any) => u.id === user.id);
    if (userIndex !== -1) {
      users[userIndex] = { ...users[userIndex], ...updatedUser };
      localStorage.setItem('fitlife_users', JSON.stringify(users));
    }
  };

  const value: AuthContextType = {
    user,
    login,
    register,
    logout,
    updateProfile,
    isLoading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};