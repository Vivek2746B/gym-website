// src/pages/WorkoutLogger.jsx
import React from 'react';
import '../styles/WorkoutLogger.css';

const supersets = {
  "Chest • Shoulders • Biceps": [
    "Bench Chest Press",
    "Incline Dumbell Chest press",
    "High to low cable fly",
    " Shoulder Press",
    "Upright Row",
    "Lateral Raises",
    "Bicep Curls",
    "Hammer Curl",
    "EZ Bar Curl"
  ],
  "Back • Triceps": [
    "Pullups/Lat Pulldown",
    "Pendlay Row/Machine Row",
    "Barbell Row",
    "Face Pulls",
    "T-Bar Row",
    "Skullcrushers",
    "Tricep Dips",
    "Overhead Tricep Extension"
  ],
  "Legs • Abs": [
    "Barbell Squats",
    "Hamstring Leg ",
    "Calf Raises",
    "Lunges",
    "Crunches",
    "Hanging abs Raises",
    "Russian Twists"
  ]
};

// Optional: assign color-coded class for each exercise based on keywords
const getExerciseClass = (exercise) => {
  const lower = exercise.toLowerCase();
  if (lower.includes('chest') || lower.includes('press') || lower.includes('fly')) return 'chest';
  if (lower.includes('shoulder') || lower.includes('arnold') || lower.includes('lateral') || lower.includes('upright')) return 'shoulders';
  if (lower.includes('bicep') || lower.includes('curl')) return 'biceps';
  if (lower.includes('tricep') || lower.includes('skull')) return 'triceps';
  if (lower.includes('back') || lower.includes('row') || lower.includes('pull')) return 'back';
  if (lower.includes('leg') || lower.includes('squat') || lower.includes('hamstring') || lower.includes('calf') || lower.includes('lunge')) return 'legs';
  if (lower.includes('crunch') || lower.includes('core') || lower.includes('abs') || lower.includes('twist')) return 'core';
  return '';
};

function WorkoutLogger() {
  return (
    <div className="workout-logger-container page-container">
      <h1 className="workout-logger-title">Your 6-Day Split Workout 🏋️‍♀️</h1>
      <p className="subtext">Log your supersets below. Stay consistent. Stay hungry.</p>

      {Object.entries(supersets).map(([supersetName, exercises], index) => (
        <div key={index} className="superset-card">
          <h2 className="superset-title">{supersetName}</h2>
          <div className="exercise-grid">
            {exercises.map((exercise, idx) => (
              <div className={`exercise-row ${getExerciseClass(exercise)}`} key={idx}>
                <span className="exercise-name">{exercise}</span>
                <input type="number" placeholder="Sets" />
                <input type="number" placeholder="Reps" />
                <input type="number" placeholder="Weight (kg)" />
                <input type="checkbox" />
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Motivational Finish Button */}
      <button className="finish-button">
        I Conquered the Iron Today 💥
      </button>
    </div>
  );
}

export default WorkoutLogger;
