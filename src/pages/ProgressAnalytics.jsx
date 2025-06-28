// src/pages/ProgressAnalytics.jsx
import React from 'react';
import '../styles/ProgressAnalytics.css';

function ProgressAnalytics() {
  return (
    <div className="analytics-container">
      <h1 className="analytics-heading">📊 Your 6-Month Progress Analytics</h1>
      <p className="analytics-subtext">
        A half-year snapshot of your transformation. Stay relentless. Stay dominant.
      </p>

      {/* Workout Summary */}
      <div className="analytics-section">
        <h2>🏋️‍♂️ Workout Overview (6 Months)</h2>
        <ul>
          <li><strong>Total Workouts Completed:</strong> 120</li>
          <li><strong>Average Sessions/Week:</strong> 4</li>
          <li><strong>Top Focused Muscle Groups:</strong> Chest, Back, Legs</li>
        </ul>
      </div>

      {/* Strength Gains */}
      <div className="analytics-section">
        <h2>📈 Strength Gains (6 Months)</h2>
        <ul>
          <li><strong>Bench Press:</strong> +25 kg over 6 months</li>
          <li><strong>Deadlift:</strong> +40 kg over 6 months</li>
          <li><strong>Squat:</strong> +35 kg over 6 months</li>
        </ul>
      </div>

      {/* Body Measurements */}
      <div className="analytics-section">
        <h2>📏 Body Measurements (Start → 6 Months)</h2>
        <ul>
          <li><strong>Weight:</strong> 62 kg → 70 kg</li>
          <li><strong>Chest:</strong> 90 cm → 100 cm</li>
          <li><strong>Waist:</strong> 76 cm → 72 cm</li>
          <li><strong>Arms:</strong> 28 cm → 34 cm</li>
        </ul>
      </div>

      {/* Full Body Report */}
      <div className="analytics-section full-report">
        <h2>🧠 Full Body Report Summary</h2>
        <p>
          Over the last six months you have logged 120 training sessions, averaging four workouts per week. 
          Strength metrics have skyrocketed—bench up by 25 kg, deadlift by 40 kg, squat by 35 kg—while waist circumference
          has dropped 4 cm. Total body weight is up 8 kg with a clear bias toward lean mass, as reflected by
          a 10 cm chest expansion and 6 cm gain in arm girth.
        </p>
        <p>
          Momentum is strong. Continue prioritizing progressive overload, adequate recovery, and the high-protein
          meal plans. You are on pace to hit your year-end goals within the next quarter.
        </p>
        <p style={{ fontWeight: 'bold', marginTop: '1rem' }}>
          ⚡ Six months down—your legend is being written. Keep pushing forward.
        </p>
      </div>
    </div>
  );
}

export default ProgressAnalytics;
