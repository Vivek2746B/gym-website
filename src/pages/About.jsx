// src/pages/About.jsx
import React from 'react';
import '../styles/about.css'; // Make sure this path correctly points to your about.css file

function About() {
    return (
        <div className="page-container">
            <h1>About HUNGER: Built for the Ruthless, Not the Regular</h1>
            <p>
                At <strong>HUNGER</strong>, this isn’t about reps and sets. This is war against weakness. We were forged to serve the ones who demand more — more power, more presence, more dominance. This is not a gym. It's a proving ground for those who dare to go beyond.
            </p>

            <img
                src="https://www.ncl.ac.uk/mediav8/sport-/gym-busy-masthead.jpg"
                alt="HUNGER Gym Interior"
                className="page-image"
                onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://placehold.co/1260x750/2a2a2a/ffffff?text=Image+Not+Found";
                }}
            />

            <h2>Our Mission</h2>
            <p>
                To awaken the beast inside every individual. At <strong>HUNGER</strong>, we fuel ambition with iron and fire. From cutting-edge machinery to elite coaching, everything here exists to help you crush limits and rebuild yourself stronger, sharper, and hungrier than ever.
            </p>

            <h2>Why Choose HUNGER?</h2>
            <div className="philosophy-points">
                <div className="point-item">
                    <h3>Uncompromising Equipment</h3>
                    <img
                        src="https://indian-retailer.s3.ap-south-1.amazonaws.com/s3fs-public/2024-05/Gym%20Equipment%20Brands12.jpg"
                        alt="Gym equipment"
                        className="point-item-image"
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "https://placehold.co/300x200/2a2a2a/ffffff?text=Image+Error";
                        }}
                    />
                    <p>We don't do average. Our arsenal features hardcore, premium-grade gear for real training — no fluff.</p>
                </div>
                <div className="point-item">
                    <h3>Elite Trainers</h3>
                    <img
                        src="https://www.fitking.in/BlogImage/25254.jpg"
                        alt="Elite trainers"
                        className="point-item-image"
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "https://placehold.co/300x200/2a2a2a/ffffff?text=Image+Error";
                        }}
                    />
                    <p>Our coaches don’t babysit — they build warriors. You’ll be pushed, guided, and transformed.</p>
                </div>
                <div className="point-item">
                    <h3>The Pack Mentality</h3>
                    <img
                        src="https://cdn-images.dzcdn.net/images/cover/1d730e0df4e2b2948b17d20d03710890/0x1900-000000-80-0-0.jpg"
                        alt="A group of people training together"
                        className="point-item-image"
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "https://placehold.co/300x200/2a2a2a/ffffff?text=Image+Error";
                        }}
                    />
                    <p>Surround yourself with alphas. Our tribe lifts hard, lives hard, and thrives together.</p>
                </div>
                <div className="point-item">
                    <h3>Full-Spectrum Domination</h3>
                    <img
                        src="https://www.newtraderu.com/wp-content/uploads/Stoicism-The-Life-Changing-Philosophy-Explained.jpg"
                        alt="Man doing pull-ups in gym"
                        className="point-item-image" // Added a new class for styling these specific images
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "https://placehold.co/300x200/2a2a2a/ffffff?text=Image+Error";
                        }}
                    />
                    <p>We don’t just train your body. We weaponize your mind and fortify your spirit.</p>
                </div>
            </div>

            <h2>Our Origin Story</h2>
            <p>
                <strong>HUNGER</strong> was born from defiance — the refusal to settle. Since 2020, we’ve grown into Chennai’s strongest cult of transformation. The name HUNGER became a badge — earned, not given. We’re not for everyone. We’re for the few who crave greatness.
            </p>

            <p>
                If you’re satisfied with average, stay home. But if you’re ready to rewrite your story, bleed for your goals, and rise above the crowd — <strong>HUNGER</strong> is waiting. Your ambition is starving. Feed it.
            </p>
        </div>
    );
}

export default About;
