import { useState } from 'react';
import './navBarStyles.css';

const NavBar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className={`navbar ${isOpen ? 'is-open' : ''}`}>
            <div className="navbar-container">
                <a href="/" className="navbar-logo">EventFinder</a>

                <button
                    className={`menu-toggle ${isOpen ? 'is-open' : ''}`}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <span className="hamburger"></span>
                </button>

                <nav className={`navbar-links ${isOpen ? 'is-open' : ''}`}>
                    <a href="#" onClick={() => setIsOpen(false)}>Home</a>
                    <a href="#" onClick={() => setIsOpen(false)}>Events</a>
                    <a href="#" onClick={() => setIsOpen(false)}>Contact</a>
                </nav>
            </div>
        </header>
    );
};

export default NavBar;
