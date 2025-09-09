import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Workouts from './pages/Workouts';
import Nutrition from './pages/Nutrition';
import BMICalculator from './pages/BMICalculator';
import CalorieTracker from './pages/CalorieTracker';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/workouts" element={<Workouts />} />
        <Route path="/nutrition" element={<Nutrition />} />
        <Route path="/bmi" element={<BMICalculator />} />
        <Route path="/calories" element={<CalorieTracker />} />
      </Routes>
    </Layout>
  );
}

export default App;