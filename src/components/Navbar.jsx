import React from "react";
import Logo from "./Logo";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="navbar-custom">
      <div className="nav-left">
        <Logo size={56} src="/src/assets/logo.png" />
        <div style={{lineHeight:1}}>
          <div style={{fontWeight:800}}>Kalpesh Parmar</div>
          <div style={{fontSize:12, opacity:.8}}>Software Developer</div>
        </div>
      </div>
      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/contact">Contact</Link>
      </nav>
    </header>
  );
}
