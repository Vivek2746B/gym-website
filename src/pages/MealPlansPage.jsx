// src/pages/MealPlansPage.jsx
import React from 'react';
import '../styles/MealPlansPage.css';

function MealPlansPage() {
    return (
        <div className="page-container nutrition-plan-container">
            <h1 className="nutrition-plan-heading">Your Personalized Meal Plans 🍽️</h1>
            <p className="nutrition-plan-intro">
                Discover a variety of delicious and healthy meal plans tailored to your fitness goals: <strong>Bulk</strong> for muscle growth and <strong>Cut</strong> for fat loss.
            </p>

            <div className="meal-plans-grid">
                {/* VEGETARIAN COLUMN */}
                <div className="meal-plan-column vegetarian">
                    <h2>🌱 Vegetarian Plans</h2>

                    {/* Veg Bulk */}
                    <div className="diet-section bulk">
                        <h3>💪 Bulk (Muscle Gain)</h3>
                        <p>High-calorie, protein-rich vegetarian meals to support muscle growth and recovery.</p>
                        <ul>
                            <li>Lentil & Paneer Curry with Brown Rice</li>
                            <li>Tofu Scramble with Whole Wheat Toast & Avocado</li>
                            <li>Quinoa & Black Bean Bowls</li>
                            <li>Protein Smoothies with Plant-Based Protein</li>
                        </ul>
                    </div>

                    {/* Veg Cut */}
                    <div className="diet-section cut">
                        <h3>✂️ Cut (Fat Loss)</h3>
                        <p>Lower-calorie, high-fiber vegetarian meals designed for fat loss while preserving muscle.</p>
                        <ul>
                            <li>Large Veggie Salads with Chickpeas</li>
                            <li>Steamed Mixed Vegetables with Hummus</li>
                            <li>Mushroom & Spinach Omelette</li>
                            <li>Vegetable Soups</li>
                        </ul>
                    </div>
                </div>

                {/* NON-VEGETARIAN COLUMN */}
                <div className="meal-plan-column non-vegetarian">
                    <h2>🍖 Non-Vegetarian Plans</h2>

                    {/* Non-Veg Bulk */}
                    <div className="diet-section bulk">
                        <h3>💪 Bulk (Muscle Gain)</h3>
                        <p>High-calorie, protein-dense meals with lean meats for maximum muscle gain.</p>
                        <ul>
                            <li>Chicken Breast with Sweet Potato & Asparagus</li>
                            <li>Steak & Eggs with Oats</li>
                            <li>Ground Turkey & Rice Bowls</li>
                            <li>Fish Fillets with Quinoa</li>
                        </ul>
                    </div>

                    {/* Non-Veg Cut */}
                    <div className="diet-section cut">
                        <h3>✂️ Cut (Fat Loss)</h3>
                        <p>Controlled-calorie meals with lean protein sources to aid fat loss and maintain muscle.</p>
                        <ul>
                            <li>Baked Salmon with Steamed Broccoli</li>
                            <li>Grilled Chicken Salad</li>
                            <li>Lean Beef Stir-fry with plenty of Veggies</li>
                            <li>Tuna Salad (no mayo) on Lettuce Wraps</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MealPlansPage;
