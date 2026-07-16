import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thanks for reaching out! We'll get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };
  
  return (
    <>
      <Navbar />

      <div className="bg-secondary bg-opacity-25 py-5">
        <div className="container py-4">
          <h1 className="text-warning-emphasis fw-bold text-center mb-5">Contact Us</h1>

          <div className="row g-5 justify-content-center">
            {/* Contact info */}
            <div className="col-12 col-md-4 text-center text-md-start">
              <h5 className="text-warning-emphasis fw-bold mb-3">Get in Touch</h5>
              <p className="text-warning-emphasis mb-4">
                Have a question about a bike, a service appointment, or anything
                else? Reach out — we'd love to hear from you.
              </p>

              <p className="text-warning-emphasis mb-2">
                <strong>Address:</strong>
                <br />
                123 Route 66, Springfield, USA
              </p>
              <p className="text-warning-emphasis mb-2">
                <strong>Phone:</strong>
                <br />
                +1 (555) 123-4567
              </p>
              <p className="text-warning-emphasis mb-2">
                <strong>Email:</strong>
                <br />
                support@hardlydavidson.com
              </p>
              <p className="text-warning-emphasis">
                <strong>Hours:</strong>
                <br />
                Mon - Sat: 9:00 AM - 7:00 PM
              </p>
            </div>

            {/* Contact form */}
            <div className="col-12 col-md-8 col-lg-6">
              <form
                onSubmit={handleSubmit}
                className="bg-white p-4 rounded shadow-sm"
              >
                <div className="mb-3">
                  <label className="form-label fw-semibold text-warning-emphasis">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Your full name"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold text-warning-emphasis">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="you@example.com"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold text-warning-emphasis">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="form-control"
                    rows="5"
                    placeholder="How can we help you?"
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="btn btn-danger px-4 py-2 fw-semibold"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Contact;
