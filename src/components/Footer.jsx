// src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/footer.css'; // Import the footer-specific styles

function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-section footer-brand">
                    <Link to="/" className="footer-logo">HUNGER</Link>
                    <p>"Fuel Your Ambition. Forge Your Strength."</p>
                    <p>&copy; {currentYear} HUNGER. All rights reserved.</p>
                </div>

                <div className="footer-section footer-links">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/about">About Us</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                    </ul>
                </div>

                <div className="footer-section footer-social">
                    <h3>Connect With Us</h3>
                    <div className="social-icons">
                        <a href="https://facebook.com/yourgym" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                            <img
                                src="https://placehold.co/30x30/3b5998/ffffff?text=f" // Modern Facebook icon look
                                alt="Facebook icon"
                                className="social-icon-image"
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = "https://placehold.co/30x30/cccccc/333333?text=FB";
                                }}
                            />
                        </a>
                        <a href="https://instagram.com/yourgym" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                            <img
                                src="https://placehold.co/30x30/E1306C/ffffff?text=ig" // Modern Instagram icon look
                                alt="Instagram icon"
                                className="social-icon-image"
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = "https://placehold.co/30x30/cccccc/333333?text=IG";
                                }}
                            />
                        </a>
                        <a href="https://twitter.com/yourgym" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                            <img
                                src="https://placehold.co/30x30/1DA1F2/ffffff?text=x" // Modern Twitter/X icon look
                                alt="Twitter icon"
                                className="social-icon-image"
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = "https://placehold.co/30x30/cccccc/333333?text=TW";
                                }}
                            />
                        </a>
                    </div>
                </div>

                <div className="footer-section footer-contact">
                    <h3>Get In Touch</h3>
                    <p>Email: <a href="mailto:info@hungerfit.com">info@hungerfit.com</a></p>
                    <p>Phone: +91 98765 43210</p>
                    <p>Address: HUNGER Fitness Hub, 123 Ambition Street, Chennai, Tamil Nadu, India</p>
                </div>
            </div>
            <div className="footer-bottom">
                Designed with <span style={{ color: '#bfa79a' }}>&hearts;</span> for Fitness Enthusiasts
            </div>
        </footer>
    );
}

export default Footer;
