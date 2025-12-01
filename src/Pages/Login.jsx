import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { UserInfoContext } from "../contexts/UserInfoContext";

const Login = () => {
  // const [userName, setUserName] = useState("");
  // const [userPass, setUserPass] = useState("");

  const [userData, setUserData] = useState([]);
  const userName = useRef("");
  const userPass = useRef("");

  const {userInfoDetails} = useContext(UserInfoContext);


  const navigate = useNavigate();

  useEffect(() => {
    const fetchUsers = async () => {
      const response = await axios.get("https://dummyjson.com/users");
      setUserData(response.data.users);
    };

    fetchUsers();
  }, []);

  useEffect(() => {
    userName.current.focus();
  }, [userData]);

  const handleSubmit = () => {
    const isValidUser = userData.some(
      (user) =>
        user.username === userName.current.value &&
        user.password === userPass.current.value
    );

    if (isValidUser) {
      const result = userData.find((user)=> user.username === userName.current.value);
      userInfoDetails(result);

      alert("Login Successful!");
      navigate("/home");
    } else {
      alert("Invalid user!");
    }
  };

  return (
    <>
      <section className="d-flex align-items-center justify-content-center mt-5 mb-3">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-5 col-lg-4">
              <div className="card shadow-sm p-4">
                <h3 className="text-center fw-bold mb-4 text-primary">Login</h3>
                <form>
                  {/* <div className="mb-3">
                    <label htmlFor="userName" className="form-label">
                      Username
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="username"
                      placeholder="Enter username"
                      onChange={(e) => setUserName(e.target.value)}
                    />
                  </div> */}

                  <div className="mb-3">
                    <label htmlFor="email" className="form-label">
                      Email address
                    </label>
                    <input
                      type="email"
                      ref={userName}
                      className="form-control"
                      id="userEmail"
                      placeholder="Enter email"
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="password" className="form-label">
                      Password
                    </label>
                    <input
                      ref={userPass}
                      type="password"
                      className="form-control"
                      id="password"
                      placeholder="Enter password"
                    />
                  </div>

                  {/* <div className="mb-3">
                    <label htmlFor="password" className="form-label">
                      Password
                    </label>
                    <input
                      type="password"
                      className="form-control"
                      id="password"
                      placeholder="Enter password"
                      onChange={(e) => setUserPass(e.target.value)}
                    />
                  </div> */}
                  <div className="d-grid mb-3">
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={handleSubmit}
                    >
                      Login
                    </button>
                  </div>
                  <p className="text-center mb-0">
                    Don't have an account?
                    <a href="" className="text-primary" onClick={()=>navigate("/register")}>Register here</a>
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Login;
