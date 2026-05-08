import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import API from "../api";

function Login() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const loginHandler = async (e) => {

    e.preventDefault();

    try {

      const res = await API.post(
        "login/",
        form
      );

      localStorage.setItem(
        "token",
        res.data.access
      );

      alert("Login Successful");

      navigate("/dashboard");

    } catch (err) {

      alert("Invalid Credentials");
    }
  };

  return (

    <div className="container">

      <div className="card">

        <h1 className="title">
          Welcome Back
        </h1>

        <form onSubmit={loginHandler}>

          <div className="input-group">

            <label>Username</label>

            <input
              type="text"
              placeholder="Enter username"
              onChange={(e) =>
                setForm({
                  ...form,
                  username: e.target.value
                })
              }
            />

          </div>

          <div className="input-group">

            <label>Password</label>

            <input
              type="password"
              placeholder="Enter password"
              onChange={(e) =>
                setForm({
                  ...form,
                  password: e.target.value
                })
              }
            />

          </div>

          <button
            className="btn"
            type="submit"
          >
            Login
          </button>

        </form>

        <div className="link">

          <Link to="/register">
            Create New Account
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Login;