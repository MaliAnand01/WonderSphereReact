import { hero1, hero2, hero3, hero4, hero5, hero6 } from "../assets/images";

const MainContent = () => {

  return (
    <section id="hero" className="mt-4 pt-4">


      <div id="heroCarousel" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src={hero6} className="d-block w-100" alt="Beach View" />
            <div className="carousel-caption">
              <h1 className="fw-bold">Explore The World With WonderSphere</h1>
              <p>Discover your next adventure today</p>
              <a href="about.html" className="btn btn-primary">
                Get Started
              </a>
            </div>
          </div>
          <div className="carousel-item">
            <img src={hero2} className="d-block w-100" alt="Mountain" />
            <div className="carousel-caption">
              <h1 className="fw-bold">Adventure Awaits You</h1>
              <p>Book your dream destinations effortlessly</p>
              <a href="register.html" className="btn btn-warning">
                Join Now
              </a>
            </div>
          </div>
          <div className="carousel-item">
            <img src={hero3} className="d-block w-100" alt="Mountain" />
            <div className="carousel-caption">
              <h1 className="fw-bold">Explore The World With WonderSphere</h1>
              <p>Discover your next adventure today</p>
              <a href="about.html" className="btn btn-primary">
                Get Started
              </a>
            </div>
          </div>
          <div className="carousel-item">
            <img src={hero4} className="d-block w-100" alt="Mountain" />
            <div className="carousel-caption">
              <h1 className="fw-bold">Adventure Awaits You</h1>
              <p>Book your dream destinations effortlessly</p>
              <a href="register.html" className="btn btn-warning">
                Join Now
              </a>
            </div>
          </div>
          <div className="carousel-item">
            <img src={hero5} className="d-block w-100" alt="Mountain" />
            <div className="carousel-caption">
              <h1 className="fw-bold">Explore The World With WonderSphere</h1>
              <p>Discover your next adventure today</p>
              <a href="about.html" className="btn btn-primary">
                Get Started
              </a>
            </div>
          </div>
          <div className="carousel-item">
            <img src={hero1} className="d-block w-100" alt="Mountain" />
            <div className="carousel-caption">
              <h1 className="fw-bold">Adventure Awaits You</h1>
              <p>Book your dream destinations effortlessly</p>
              <a href="register.html" className="btn btn-warning">
                Join Now
              </a>
            </div>
          </div>
        </div>
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon"></span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>
    </section>
  );
};

export default MainContent;
