import React from 'react';
import { useNavigate } from 'react-router-dom';          // ✅ add this
import '../styles/ProgressTrackerPage.css';

function ProgressTrackerPage() {
  const navigate = useNavigate();                        // ✅ hook

  return (
    <div className="progress-tracker-container page-container">
      <h1 className="progress-tracker-heading">Your Progress Tracker 📈</h1>
      <p className="progress-tracker-intro">
        Visualize your gains and celebrate every milestone on your journey to dominance.
      </p>

      <div className="content-section">
        <h3>Weight & Body Metrics</h3>
        <p>Track changes in your weight, body fat, and muscle mass over time.</p>
        <img
          src="https://img.freepik.com/premium-vector/body-measurement-tracker-men-weight-loss_132079-624.jpg"
          alt="Body metrics graph"
        />
      </div>

      <div className="content-section">
        <h3>Performance Graphs</h3>
        <p>See how your lifts, speed, and endurance are improving with detailed graphs.</p>
        <img
          src="https://www.ielts-mentor.com/images/writingsamples/ielts-graph-122-male-and-female-fitness-membership.png"
          alt="Performance graphs"
        />
      </div>

      {/* ✅ navigate to analytics on click */}
      <button
        className="cta-button primary-hero-button"
        style={{ marginTop: '50px' }}
        onClick={() => navigate('/progress-analytics')}
      >
        View Full Analytics
      </button>
    </div>
  );
}

export default ProgressTrackerPage;
