import React, { useState } from "react";
import hardlyLogo from "../assets/hardlyLogo.jpg";
import "../common.css";
import { Link } from "react-router-dom";
import more from "../assets/icons/more.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <nav className="bg-transparent">
        <div className="container py-2">
          {/* Top row: logo + hamburger (hamburger only visible below lg) */}
          <div className="d-flex justify-content-between align-items-center">
            <div className="logo">
              <img
                src={hardlyLogo}
                alt="hardly's Logo"
                width={100}
                height={100}
              />
            </div>

            <button
              className="navbar-toggler d-lg-none border-0 bg-white"
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle navigation"
              aria-expanded={isOpen}
            >
              <img src={more} alt="more" width={50} height={50} />
            </button>

            {/* Inline links on large screens only */}
            <div className="navLinks d-none d-lg-flex gap-5 h5 mb-0 gap-5">
              <Link to="/">Home</Link>
              <Link to="/allBikes">Bikes</Link>
              <Link to="/aboutus">About</Link>
              <Link to="/contactus">Contact</Link>
            </div>
          </div>

          {/* Dropdown links on small screens only, shown when isOpen */}
          {isOpen && (
            <div className="navLinks d-flex d-lg-none flex-column gap-3 h5 mt-3 pb-2">
              <Link to="/" className="nav-link text-white" onClick={closeMenu}>
                Home
              </Link>
              <Link
                to="/allBikes"
                className="nav-link text-white"
                onClick={closeMenu}
              >
                Bikes
              </Link>
              <Link
                to="/aboutus"
                className="nav-link text-white"
                onClick={closeMenu}
              >
                About
              </Link>
              <Link
                to="/contactus"
                className="nav-link text-white"
                onClick={closeMenu}
              >
                Contact
              </Link>
            </div>
          )}
        </div>
      </nav>
    </>
  );
};

export default Navbar;
