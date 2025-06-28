import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

/* Layout */
import Navbar from './components/Navbar';
import Footer from './components/Footer';

/* Core pages */
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';

/* Gym-flow pages */
import ArenaPage from './pages/ArenaPage';
import UserDetailsForm from './pages/UserDetailsForm';
import TrackWorkoutsPage from './pages/TrackWorkoutsPage';
import NutritionPlanPage from './pages/NutritionPlanPage';
import ProgressTrackerPage from './pages/ProgressTrackerPage';
import DailyMotivationPage from './pages/DailyMotivationPage';
import WorkoutLogger from './pages/WorkoutLogger';
import MealPlansPage from './pages/MealPlansPage';
import ProgressAnalytics from './pages/ProgressAnalytics';   // NEW

import './styles/global.css';

function App() {
  return (
    <Router>
      <Navbar />

      <main className="main-content">
        <Routes>
          {/* Public */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          {/* Gym flow */}
          <Route path="/arena" element={<ArenaPage />} />
          <Route path="/user-details" element={<UserDetailsForm />} />
          <Route path="/track-workouts" element={<TrackWorkoutsPage />} />
          <Route path="/nutrition-plan" element={<NutritionPlanPage />} />
          <Route path="/progress-tracker" element={<ProgressTrackerPage />} />
          <Route path="/daily-motivation" element={<DailyMotivationPage />} />

          {/* Logger + Analytics */}
          <Route path="/log-workout" element={<WorkoutLogger />} />    {/* keeps your navigate('/log-workout') */}
          <Route path="/Progress-Analytics" element={<ProgressAnalytics />} /> {/* NEW */}

          {/* Meal plans */}
          <Route path="/meal-plans" element={<MealPlansPage />} />

          {/* Fallback */}
          <Route
            path="*"
            element={
              <div style={{ textAlign: 'center', marginTop: '100px', color: '#888' }}>
                <h2>⚠️ 404 – Page Not Found</h2>
                <p>The page you’re looking for doesn’t exist.</p>
              </div>
            }
          />
        </Routes>
      </main>

      <Footer />
    </Router>
  );
}

export default App;
