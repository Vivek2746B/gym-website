// src/pages/TrackWorkoutsPage.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/TrackWorkoutsPage.css';

function TrackWorkoutsPage() {
    const navigate = useNavigate();

    const handleStartLogging = () => {
        navigate('/log-workout');
    };

    return (
        <div className="track-workouts-container page-container">
            <h1 className="track-workouts-heading">Track Your Workouts 🏋️‍♀️</h1>
            <p className="track-workouts-intro">
                Log your exercises, sets, reps, and weights to see your progress soar.
            </p>

            <div className="content-section">
                <h3>Log New Workout</h3>
                <p>Use our intuitive logger to record your daily grind.</p>
                <img
                    src="https://cdn.venngage.com/template/thumbnail/full/0197f195-c423-42ad-b8f8-4d69bea004f8.webp"
                    alt="Log new workout visual"
                />
            </div>

            <div className="content-section">
                <h3>View History</h3>
                <p>Analyze your past performance and identify trends.</p>
                <img
                    src="https://cache.sporttracks.mobi/blog/images/2014/02/training-load-example-constant.png"
                    alt="Workout history graph"
                />
            </div>

            <button
                className="cta-button primary-hero-button"
                style={{ marginTop: '50px' }}
                onClick={handleStartLogging}
            >
                START LOGGING
            </button>
        </div>
    );
}

export default TrackWorkoutsPage;
