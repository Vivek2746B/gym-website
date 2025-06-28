// src/components/Navbar.jsx
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import '../styles/navbar.css';

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const toggleMenu = () => setMenuOpen(!menuOpen);

    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <NavLink to="/" onClick={() => setMenuOpen(false)}>HUNGER</NavLink>
            </div>

            <div className={`burger ${menuOpen ? 'open' : ''}`} onClick={toggleMenu}>
                <span />
                <span />
                <span />
            </div>

            <ul className={`navbar-links ${menuOpen ? 'active' : ''}`}>
                <li>
                    <NavLink to="/" onClick={() => setMenuOpen(false)} className={({ isActive }) => isActive ? 'active-link' : ''}>Home</NavLink>
                </li>
                <li>
                    <NavLink to="/about" onClick={() => setMenuOpen(false)} className={({ isActive }) => isActive ? 'active-link' : ''}>About</NavLink>
                </li>
                <li>
                    <NavLink to="/contact" onClick={() => setMenuOpen(false)} className={({ isActive }) => isActive ? 'active-link' : ''}>Contact</NavLink>
                </li>
            </ul>
        </nav>
    );
}

export default Navbar;
