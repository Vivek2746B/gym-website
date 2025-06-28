// src/pages/NutritionPlanPage.jsx
import React from 'react';
import { Link } from 'react-router-dom'; // Import Link from react-router-dom
import '../styles/NutritionPlanPage.css'; // New CSS file for this page

function NutritionPlanPage() {
    return (
        <div className="nutrition-plan-container page-container">
            <h1 className="nutrition-plan-heading">Your Nutrition Plan 🥦</h1>
            <p className="nutrition-plan-intro">
                Fuel your body for peak performance with a personalized nutrition strategy.
            </p>
            <div className="content-section">
                <h3>Meal Recommendations</h3>
                <p>Curated meals to meet your dietary needs and fitness goals.</p>
                <img src="https://cdn.swipefile.com/2022/11/protein-chart-animal-vs-plant.jpg?width=3840&quality=80" alt="Protein Chart" />
            </div>
            <div className="content-section">
                <h3>Recipe Ideas</h3>
                <p>Delicious and easy-to-make recipes to keep your diet exciting.</p>
                <img src="https://images.immediate.co.uk/production/volatile/sites/30/2013/11/Veggie-protein-chilli-b7d285f.jpg?quality=90&webp=true&resize=375,341" alt="Recipe Ideas" />
            </div>
            {/* Wrap the button with the Link component */}
            <Link to="/meal-plans"> {/* This path should match the route you defined in App.jsx */}
                <button className="cta-button primary-hero-button" style={{ marginTop: '50px' }}>
                    Access Meal Plans
                </button>
            </Link>
        </div>
    );
}

export default NutritionPlanPage;