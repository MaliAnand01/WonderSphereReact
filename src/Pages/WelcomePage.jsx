import Navbar from "../Components/Navbar";
import MainContent from "./MainContent";
import Footer from "../Components/Footer";
import Login from "./Login";
// import { useState } from "react";
import Register from "./Register";
import About from "./About";
import Contact from "./Contact";
import OTPBox from "../Components/OTPBox";
import { Route, Routes } from "react-router-dom";

const WelcomePage = () => {
  // const [navOption, setNavOption] = useState("mainPage");

  return (
    <>
      {/* <Navbar option={setNavOption} />
      {navOption === "mainPage" && <MainContent />}
      {navOption === "Login" && <Login option={setNavOption} />}
      {navOption === "Register" && <Register />}
      {navOption === "About" && <About option={setNavOption} />}
      {navOption === "Contact" && <Contact />}
      <Footer /> */}

      <Navbar />
      <Routes>
        <Route path="/" element={<MainContent />} />
        <Route path="about" element={<About />} />
        <Route path="otp" element={<OTPBox />} />
        <Route path="contact" element={<Contact />} />
      </Routes>
      <Footer />
    </>
  );
};

export default WelcomePage;
