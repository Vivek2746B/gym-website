// src/pages/Contact.jsx
import React from 'react';
import '../styles/contact.css'; // Link to the new CSS file

function Contact() {
    return (
        <div className="contact-container page-container"> {/* Reusing page-container for consistent basic styling */}
            <h1 className="contact-heading">Connect with HUNGER</h1>
            <p className="contact-intro-text">Step into your transformation. We’re here to fuel your ambition, guide your journey, and unleash your strength.</p>

            <div className="contact-info-grid">
                <div className="contact-details-block">
                    <h2 className="section-title">Contact Details</h2>
                    <p className="contact-item">Email: <a href="mailto:info@hungerfit.com" className="contact-link">info@hungerfit.com</a></p>
                    <p className="contact-item">Phone: <a href="tel:+919876543210" className="contact-link">+91 98765 43210</a></p>
                    <p className="contact-item">Location: HUNGER Fitness Hub, 123 Ambition Street, Chennai, Tamil Nadu, India</p>
                </div>

                <div className="contact-image-block">
                    <img
                        src="https://hungerinthewild.com/wp-content/uploads/2022/09/DSC08159.webp"
                        alt="Contact Us"
                        className="contact-main-image"
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "https://placehold.co/600x400/2a2a2a/ffffff?text=Contact+Image";
                        }}
                    />
                </div>
            </div>

            <h2 className="section-title">Membership Plans</h2>
            <ul className="membership-plans-list">
                <li><strong>🔥 Starter Pack (Monthly):</strong> ₹1,499 – Full gym access, group workouts, and trainer tips</li>
                <li><strong>💪 Warrior Pass (Quarterly):</strong> ₹3,999 – 3 months of access + one fitness assessment/month</li>
                <li><strong>⚡️ 6-Month Power Plan:</strong> ₹7,499 – 6 months of access + two personal training sessions</li>
                <li><strong>🌟 9-Month Immersion:</strong> ₹10,999 – 9 months of access + three personal training sessions + nutrition guidance</li>
                <li><strong>👑 Annual Transformation Plan:</strong> ₹14,999 – 12 months access + 4 personal training sessions</li>
            </ul>

            <h2 className="section-title current-offers-title">🔥 Current Offers</h2>
            <ul className="current-offers-list">
                <li><strong>🎓 Student Special:</strong> ₹1,199/month with valid student ID</li>
                <li><strong>🎁 Free Trial Week:</strong> 7-day full access for first-time visitors</li>
                <li><strong>👥 Bring a Friend:</strong> Get ₹500 off on any plan when joining with a buddy</li>
            </ul>

            <p className="call-to-action-text">
                💬 DM us on Instagram or WhatsApp to claim your offer and book your first session!
            </p>
        </div>
    );
}

export default Contact;
