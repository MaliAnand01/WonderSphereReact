import React from "react";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
// import MainContent from "./Pages/MainContent";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <>
      <Navbar />
        <main> <Outlet/> </main>
      <Footer />
    </>
  );
};

export default Layout;
