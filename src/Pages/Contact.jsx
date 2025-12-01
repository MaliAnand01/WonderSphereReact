import React from "react";

const Contact = () => {
  return (
    <>
      <section className="py-5 mt-5 text-center bg-primary text-white">
        <div className="container">
          <h1 className="fw-bold">Contact Us</h1>
          <p className="lead">
            Have questions or need help? Send us a message and we'll get back to
            you.
          </p>
        </div>
      </section>

      {/* <!-- Contact Form & Info --> */}

      <section className="py-5">
        <div className="container">
          <div className="row g-4">
            {/* <!-- Contact Form --> */}

            <div className="col-md-7">
              <div className="card border-0 shadow-sm p-4">
                <h3 className="mb-4 text-primary fw-bold">Send a Message</h3>
                <form>
                  <div className="mb-3">
                    <label htmlFor="name" className="form-label">
                      Full Name
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="name"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label">
                      Email Address
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      id="email"
                      placeholder="Enter your email"
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="subject" className="form-label">
                      Subject
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="subject"
                      placeholder="Subject"
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="message" className="form-label">
                      Message
                    </label>
                    <textarea
                      className="form-control"
                      id="message"
                      rows="5"
                      placeholder="Write your message"
                    ></textarea>
                  </div>
                  <div className="d-grid">
                    <button type="submit" className="btn btn-primary">
                      Send Message
                    </button>
                  </div>
                </form>
              </div>
            </div>

            <div className="col-md-5">
              <div className="p-4">
                <h4 className="text-primary fw-bold mb-3">Our Contact Info</h4>
                <p>
                  <i className="bi bi-geo-alt-fill me-2"></i>123 WonderSphere
                  St, Mumbai, India
                </p>
                <p>
                  <i className="bi bi-telephone-fill me-2"></i>+91 82786 69156
                </p>
                <p>
                  <i className="bi bi-envelope-fill me-2"></i>
                  info@wondersphere.com
                </p>

                <h5 className="fw-bold mt-4 mb-3">Follow Us</h5>
                <div>
                  <a href="#" className="text-primary me-3 fs-4">
                    <i className="bi bi-facebook"></i>
                  </a>
                  <a href="#" className="text-primary me-3 fs-4">
                    <i className="bi bi-twitter"></i>
                  </a>
                  <a href="#" className="text-primary me-3 fs-4">
                    <i className="bi bi-instagram"></i>
                  </a>
                  <a href="#" className="text-primary fs-4">
                    <i className="bi bi-linkedin"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
