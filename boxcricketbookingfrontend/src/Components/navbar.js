import React from "react";
import { Link } from "react-router-dom";
import "./styles.css";

function Navbar({ className }) {
    return (
        <nav className={`navbar ${className}`}>
            <div className="nav-content">
                <div className="logo">
                    <Link to="/"><img src="/isclogo-bgremove.png" alt="Logo" /></Link>
                </div>
                <div className="nav-links">
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/booking">Booking</Link></li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}
export default Navbar;