import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/ArenaPage.css';

function ArenaPage() {
     const navigate = useNavigate();
    const username = "Warrior"; // Replace with actual user data from auth or props

    return (
        <div className="arena-container page-container">
            <h1 className="arena-heading">Welcome back, {username} 💪</h1>
            <p className="arena-intro-text">
                "The day doesn’t begin until you dominate it. Enter the Arena — it’s time to remind the world who you are."
            </p>

            {/* Quick Access Cards */}
            <section className="arena-cards-section">
                <div className="arena-card" onClick={() => navigate('/track-workouts')}>
    📓 Track Workouts
</div>
<div className="arena-card" onClick={() => navigate('/nutrition-plan')}>
    🥗 Nutrition Plan
</div>
<div className="arena-card" onClick={() => navigate('/progress-tracker')}>
    📈 Progress Tracker
</div>
<div className="arena-card" onClick={() => navigate('/daily-motivation')}>
    🔥 Daily Motivation
</div>
 </section>

            {/* Motivational Block */}
            <section className="arena-quote-block">
                <blockquote>
                    "Weaklings wait to feel inspired. I act. I dominate. I evolve."
                </blockquote>
            </section>

            {/* User Progress Image */}
            <section className="arena-progress-section">
                <h2>Your Progress</h2>
                <img
                    src="https://hips.hearstapps.com/hmg-prod/images/mh-mvp-uscleover50-chart-661700a36bee9.jpg"
                    alt="Progress chart"
                    className="arena-progress-image"
                />
            </section>

            {/* Existing Arena Content (unchanged) */}
            {/* ... retain all your current image-text content blocks here ... */}

           
        </div>
    );
}

export default ArenaPage;
