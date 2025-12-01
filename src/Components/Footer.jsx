import React from "react";


const Footer = () => {
  return (
    <>
      <footer className="bg-primary text-white pt-5 pb-3">
        <div className="container">
          <div className="row">
            <div className="col-md-4 mb-4">
              <h5 className="fw-bold">WonderSphere</h5>
              <p>
                Explore the world with curated travel experiences and
                unforgettable adventures.
              </p>
            </div>

            <div className="col-md-4 mb-4">
              <h5 className="fw-bold">Quick Links</h5>
              <ul className="list-unstyled">
                <li>
                  <a
                    href="index.html"
                    className="text-white text-decoration-none"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="about.html"
                    className="text-white text-decoration-none"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="contact.html"
                    className="text-white text-decoration-none"
                  >
                    Contact
                  </a>
                </li>
                <li>
                  <a
                    href="login.html"
                    className="text-white text-decoration-none"
                  >
                    Login
                  </a>
                </li>
                <li>
                  <a
                    href="register.html"
                    className="text-white text-decoration-none"
                  >
                    Register
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-md-4 mb-4">
              <h5 className="fw-bold">Contact Us</h5>
              <p>Email: info@wondersphere.com</p>
              <p>Phone: +91 82786 69156</p>
              <div>
                <a href="#" className="text-white me-2">
                  <i className="bi bi-facebook"></i>
                </a>
                <a href="#" className="text-white me-2">
                  <i className="bi bi-twitter"></i>
                </a>
                <a href="#" className="text-white me-2">
                  <i className="bi bi-instagram"></i>
                </a>
                <a href="#" className="text-white">
                  <i className="bi bi-linkedin"></i>
                </a>
              </div>
            </div>
          </div>

          <hr className="bg-light" />
          <p className="text-center mb-0">
            &copy; 2025 WonderSphere. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
};

export default Footer;
