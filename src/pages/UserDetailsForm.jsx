// src/pages/UserDetailsForm.jsx
import React, { useState } from 'react';
import '../styles/UserDetailsForm.css'; // Link to the new CSS file

function UserDetailsForm() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        age: '',
        fitnessGoal: '',
        experienceLevel: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevData => ({
            ...prevData,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Here you would typically send the formData to a backend server
        // or handle it according to your application's logic (e.g., Firebase Firestore)
        console.log('User Details Submitted:', formData);
        alert('Thank you for your submission! We will get back to you soon.');
        // Optionally clear the form or redirect
        setFormData({
            name: '',
            email: '',
            phone: '',
            age: '',
            fitnessGoal: '',
            experienceLevel: ''
        });
    };

    return (
        <div className="user-details-container page-container">
            <h1 className="form-heading">Unlock Your Potential</h1>
            <p className="form-intro-text">Share a few details with us, and we'll craft a personalized path to your dominance.</p>

            <form onSubmit={handleSubmit} className="details-form">
                <div className="form-group">
                    <label htmlFor="name">Full Name:</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="email">Email Address:</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="phone">Phone Number:</label>
                    <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="e.g., +91 9876543210"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="age">Age:</label>
                    <input
                        type="number"
                        id="age"
                        name="age"
                        value={formData.age}
                        onChange={handleChange}
                        placeholder="Your age"
                        min="16" // Assuming a minimum age for gym
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="fitnessGoal">Primary Fitness Goal:</label>
                    <select
                        id="fitnessGoal"
                        name="fitnessGoal"
                        value={formData.fitnessGoal}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select your goal</option>
                        <option value="muscle_gain">Muscle Gain</option>
                        <option value="weight_loss">Weight Loss</option>
                        <option value="strength_training">Strength Training</option>
                        <option value="endurance">Endurance</option>
                        <option value="flexibility">Flexibility</option>
                        <option value="overall_health">Overall Health</option>
                        <option value="other">Other</option>
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="experienceLevel">Fitness Experience Level:</label>
                    <div className="radio-group">
                        <label>
                            <input
                                type="radio"
                                name="experienceLevel"
                                value="beginner"
                                checked={formData.experienceLevel === 'beginner'}
                                onChange={handleChange}
                                required
                            /> Beginner
                        </label>
                        <label>
                            <input
                                type="radio"
                                name="experienceLevel"
                                value="intermediate"
                                checked={formData.experienceLevel === 'intermediate'}
                                onChange={handleChange}
                            /> Intermediate
                        </label>
                        <label>
                            <input
                                type="radio"
                                name="experienceLevel"
                                value="advanced"
                                checked={formData.experienceLevel === 'advanced'}
                                onChange={handleChange}
                            /> Advanced
                        </label>
                    </div>
                </div>

                <button type="submit" className="submit-button primary-hero-button">Submit & Get Started</button>
            </form>
        </div>
    );
}

export default UserDetailsForm;
