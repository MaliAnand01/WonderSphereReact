import React from "react";
import { team2, team3, user2 } from "../assets/images";

const About = ({ option }) => {
  return (
    <>
      {/* <!-- About Hero Section --> */}
      <section className="py-5 mt-5 bg-primary text-white text-center">
        <div className="container">
          <h1 className="fw-bold">About WonderSphere</h1>
          <p className="lead">
            Discover our mission, vision, and the team behind your unforgettable
            journeys
          </p>
        </div>
      </section>

      {/* <!-- Mission & Vision --> */}
      <section className="py-5">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-6">
              <h2 className="text-primary fw-bold">Our Mission</h2>
              <p>
                At WonderSphere, our mission is to make travel experiences
                seamless, exciting, and memorable. We curate personalized trips
                to inspire exploration and cultural discovery around the world.
              </p>
            </div>
            <div className="col-md-6">
              <h2 className="text-primary fw-bold">Our Vision</h2>
              <p>
                Our vision is to become the most trusted travel companion for
                explorers globally, offering exceptional service, curated
                experiences, and unforgettable adventures.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* <!-- Team Section --> */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold text-primary">Meet Our Team</h2>
            <p className="text-muted">
              Passionate travelers and professionals who make your journey
              perfect
            </p>
          </div>

          <div className="row g-4">
            {/* <!-- Team Member 1 --> */}
            <div className="col-md-4">
              <div className="card border-0 shadow-sm text-center p-4">
                <img
                  src={user2}
                  className="rounded-circle mx-auto mb-3"
                  alt="Team Member 1"
                  width="120"
                  height="120"
                />
                <h5 className="fw-semibold mb-0">Anand Mali</h5>
                <small className="text-secondary">Founder & CEO</small>
              </div>
            </div>

            {/* <!-- Team Member 2 --> */}
            <div className="col-md-4">
              <div className="card border-0 shadow-sm text-center p-4">
                <img
                  src={team3}
                  className="rounded-circle mx-auto mb-3"
                  alt="Team Member 2"
                  width="120"
                  height="120"
                />
                <h5 className="fw-semibold mb-0">Nancie Yuson</h5>
                <small className="text-secondary">Travel Consultant</small>
              </div>
            </div>

            {/* <!-- Team Member 3 --> */}
            <div className="col-md-4">
              <div className="card border-0 shadow-sm text-center p-4">
                <img
                  src={team2}
                  className="rounded-circle mx-auto mb-3"
                  alt="Team Member 3"
                  width="120"
                  height="120"
                />
                <h5 className="fw-semibold mb-0">Krishnakant Mane</h5>
                <small className="text-secondary">Operations Manager</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* <!-- CTA Section --> */}
      <section id="cta" className="py-5 bg-dark text-white text-center">
        <div className="container text-center">
          <h2 className="fw-bold mb-3">Ready to Start Your Adventure?</h2>
          <p className="mb-4">
            Join WonderSphere today and explore amazing destinations around the
            world!
          </p>
          <button
            type="button"
            className="btn btn-light btn-lg me-3"
            onClick={() => option("Register")}
          >
            Register Now
          </button>
          <button
            type="button"
            className="btn btn-outline-light btn-lg"
            onClick={() => option("Contact")}
          >
            Contact Us
          </button>
        </div>
      </section>
    </>
  );
};

export default About;
