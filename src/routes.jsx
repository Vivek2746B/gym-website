import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';

import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import UserDetailsForm from './pages/UserDetailsForm';
import ArenaPage from './pages/ArenaPage';
import TrackWorkoutsPage from './pages/TrackWorkoutsPage';
import NutritionPlanPage from './pages/NutritionPlanPage';
import ProgressTrackerPage from './pages/ProgressTrackerPage';
import DailyMotivationPage from './pages/DailyMotivationPage';
import WorkoutLogger from './pages/WorkoutLogger';
import MealPlansPage from './pages/MealPlansPage';               // ✅ NEW
import ProgressAnalytics from './pages/ProgressAnalytics';       // ✅ NEW

/* ---------- simple top-bar navbar ---------- */
const Navbar = () => (
  <nav className="top-nav">
    <Link to="/">Home</Link>
    <Link to="/log-workout">Workout Logger</Link>
    <Link to="/meal-plans">Meal Plans</Link>
    <Link to="/progress-analytics">Analytics</Link>
    <Link to="/daily-motivation">Motivation</Link>
  </nav>
);

function AppRoutes() {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Core */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* Flow */}
        <Route path="/user-details" element={<UserDetailsForm />} />
        <Route path="/arena" element={<ArenaPage />} />
        <Route path="/track-workouts" element={<TrackWorkoutsPage />} />
        <Route path="/nutrition-plan" element={<NutritionPlanPage />} />
        <Route path="/progress-tracker" element={<ProgressTrackerPage />} />
        <Route path="/daily-motivation" element={<DailyMotivationPage />} />

        {/* Logger + New Pages */}
        <Route path="/log-workout" element={<WorkoutLogger />} />
        <Route path="/meal-plans" element={<MealPlansPage />} />
        <Route path="/Progress-Analytics" element={<ProgressAnalytics />} />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default AppRoutes;
