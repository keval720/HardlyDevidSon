import React from "react";
import "../common.css"
import hardlyLogo from "../assets/hardlyLogo.jpg"

const Footer = () => {
  return (
    <>
      <footer className="bg-transparent pt-5 pb-3">
        <div className="container">
          <div className="row g-4">
            {/* Brand column */}
            <div className="col-md-4">
              <img
                src={hardlyLogo}
                alt="Hardly Davidson Logo"
                width={90}
                height={90}
              />
              <p className="mt-3 ">
                Hardly Davidson Family has been a trusted name in motorcycles
                for generations, built on a genuine passion for the open road.
              </p>
            </div>

            {/* Quick links */}
            <div className="col-md-2">
              <h6 className="text-uppercase mb-3">Quick Links</h6>
              <ul className="list-unstyled">
                <li className="mb-2">
                  <a
                    href="#home"
                    className="text-decoration-none"
                  >
                    Home
                  </a>
                </li>
                <li className="mb-2">
                  <a
                    href="#product"
                    className="text-decoration-none"
                  >
                    Products
                  </a>
                </li>
                <li className="mb-2">
                  <a
                    href="#about"
                    className="text-decoration-none"
                  >
                    About Us
                  </a>
                </li>
                <li className="mb-2">
                  <a
                    href="#contactus"
                    className="text-decoration-none"
                  >
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact info */}
            <div className="col-md-3">
              <h6 className="text-uppercase mb-3">Contact</h6>
              <ul className="list-unstyled ">
                <li className="mb-2">123 Route 66, Springfield, USA</li>
                <li className="mb-2">+1 (555) 123-4567</li>
                <li className="mb-2">support@hardlydavidson.com</li>
              </ul>
            </div>

            {/* Social links */}
            <div className="col-md-3">
              <h6 className="text-uppercase mb-3">Follow Us</h6>
              <div className="d-flex gap-3">
                <a href="#" className=" fs-5">
                  <i className="bi bi-facebook"></i>FB
                </a>
                <a href="#" className=" fs-5">
                  <i className="bi bi-instagram"></i>IG
                </a>
                <a href="#" className=" fs-5">
                  <i className="bi bi-twitter"></i>TW
                </a>
                <a href="#" className=" fs-5">
                  <i className="bi bi-youtube"></i>YT
                </a>
              </div>
            </div>
          </div>

          <hr/>

          <div className="text-center  small">
            &copy; {new Date().getFullYear()} Hardly Davidson Family. All rights
            reserved.
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
