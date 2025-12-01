import { useReducer } from "react";
import { useNavigate } from "react-router-dom";

const initialData = {
  fullname: "",
  email: "",
  phone: "",
  password: "",
};

const reducer = (state, action) => {
  return {
    ...state,
    [action.field]: action.value,
  }
};

const Register = () => {
  const navigate = useNavigate();

  const [state, dispatch] = useReducer(reducer, initialData);

  const handleChange = (e) => {
    dispatch(
      {
        field: e.target.name,
        value: e.target.value,
      }
    );
  };

  const handleSubmit = ()=>{
    console.log(state);
    alert("Registered successfully!")
    navigate("/");
  }

  return (
    <>
      <section className="d-flex align-items-center justify-content-center mt-3 vh-100">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-5 col-lg-4">
              <div className="card shadow-sm p-4">
                <h3 className="text-center fw-bold mb-4 text-primary">
                  Register
                </h3>
                <form>
                  <div className="mb-3">
                    <label htmlFor="fullname" className="form-label">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="fullname"
                      className="form-control"
                      id="fullname"
                      placeholder="Enter full name"
                      onChange={handleChange}
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label">
                      Email address
                    </label>
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      id="email"
                      placeholder="Enter email"
                      onChange={handleChange}
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="phone" className="form-label">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      className="form-control"
                      id="phone"
                      placeholder="Enter phone number"
                      onChange={handleChange}
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="password" className="form-label">
                      Password
                    </label>
                    <input
                    name="password"
                      type="password"
                      className="form-control"
                      id="password"
                      placeholder="Enter password"
                      onChange={handleChange}
                    />
                  </div>
                  {/* <div className="mb-3">
                    <label htmlFor="confirmPassword" className="form-label">
                      Confirm Password
                    </label>
                    <input
                      type="password"
                      className="form-control"
                      id="confirmPassword"
                      placeholder="Confirm password"
                    />
                  </div> */}
                  <div className="d-grid mb-3">
                    <button
                      onClick={handleSubmit}
                      type="button"
                      className="btn btn-primary"
                    >
                      Register
                    </button>
                  </div>
                  <p className="text-center mb-0">
                    Already have an account?{" "}
                    <a href="" onClick={() => navigate("/login")}>
                      Login here
                    </a>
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

export default Register;
