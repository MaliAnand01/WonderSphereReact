import "./app.css";
import { Routes, Route } from "react-router-dom";
import Layout from "../src/Layout";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Register from "./Pages/Register";
import MainContent from "./Pages/MainContent";
import Login from "./Pages/Login";
import Demo from "./Pages/Demo";
import UserInfoProvider from "./providers/UserInfoProvider";
import LinkProvider from "./providers/LinkProvider";
import Logout from "./Components/Logout";
import UseQueryDemo from "./Pages/UseQueryDemo";

const App = () => {
  return (
    <>
      <LinkProvider>
        <UserInfoProvider>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<MainContent />} />
              <Route path="home" element={<MainContent />} />
              <Route path="about" element={<About />} />
              <Route path="logout" element={<Logout />} />
              <Route path="contact" element={<Contact />} />
              <Route path="login" element={<Login />} />
              <Route path="register" element={<Register />} />
            </Route>
            <Route path="demo" element={<Demo />} />
            <Route path="usequery" element={<UseQueryDemo />} />
          </Routes>
        </UserInfoProvider>
      </LinkProvider>
    </>
  );
};

export default App;
