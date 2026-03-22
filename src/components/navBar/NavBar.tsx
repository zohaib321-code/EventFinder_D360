import './navBarStyles.css';

const NavBar = () => {
    return (
        <header className="navbar">
            <div className="navbar-container">
                <a href="/" className="navbar-logo">EventFinder</a>
                <nav className="navbar-links">
                    <a href="#">Home</a>
                    <a href="#">Events</a>
                    <a href="#">Contact</a>
                </nav>
            </div>
        </header>
    );
};

export default NavBar;
