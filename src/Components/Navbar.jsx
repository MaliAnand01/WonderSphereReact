import logoIcon from "../assets/LogoIcon.png";
import logoText from "../assets/brandLogoText.png";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { UserInfoContext } from "../contexts/UserInfoContext";
import { LinksContext } from "../contexts/LinksContext";

const Navbar = () => {
  const { userInfo } = useContext(UserInfoContext);
  const { getLinkDetails } = useContext(LinksContext);

  const NavLinks = getLinkDetails(userInfo.userrole);

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light bg-light fixed-top shadow-lg ">
        <div className="container">
          <Link
            className="navbar-brand d-flex justify-content-center align-items-center"
            to="home"
          >
            <img src={logoIcon} alt="WonderSphere Logo" height="45" />
            <img src={logoText} alt="LogoText" height="45" />
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              {NavLinks.map((link, idx) => {
                return (
                  <li className="nav-item" key={idx}>
                    <Link className="nav-link" to={link.linkurl}>
                      {link.linkname}
                    </Link>
                  </li>
                );
              })}
              {/* <li className="nav-item">
                <Link to="about" className="nav-link">
                  About
                </Link>
              </li>

              <li className="nav-item">
                <Link to="contact" className="nav-link">
                  Contact
                </Link>
              </li>

              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Account
                </a>
                <ul className="dropdown-menu">
                  <li className="nav-item">
                    <Link to="login" className="nav-link">
                      Login
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link to="register" className="nav-link">
                      Register
                    </Link>
                  </li>
                </ul>
              </li> */}

              <li className="nav-item">
                <span className="btn btn-warning">
                  {userInfo.userfname + userInfo.userlname}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
