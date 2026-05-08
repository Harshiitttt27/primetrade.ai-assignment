import { useState } from "react";

import {
  useNavigate,
  Link
} from "react-router-dom";

import API from "../api";

function Register() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const registerHandler = async (e) => {

    e.preventDefault();

    try {

      await API.post(
        "auth/register/",
        form
      );

      alert("Registration Successful");

      navigate("/");

    } catch (err) {

      if (err.response?.data?.username) {

        alert(
          err.response.data.username[0]
        );

      } else if (err.response?.data?.email) {

        alert(
          err.response.data.email[0]
        );

      } else {

        alert("Registration Failed");
      }
    }
  };

  return (

    <div className="container">

      <div className="card">

        <h1 className="title">
          Create Account
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "white",
            marginBottom: "25px",
            opacity: "0.9"
          }}
        >
          Register to manage your tasks
        </p>

        <form onSubmit={registerHandler}>

          <div className="input-group">

            <label>
              Username
            </label>

            <input
              type="text"
              placeholder="Enter username"
              value={form.username}
              onChange={(e) =>
                setForm({
                  ...form,
                  username: e.target.value
                })
              }
              required
            />

          </div>

          <div className="input-group">

            <label>
              Email
            </label>

            <input
              type="email"
              placeholder="Enter email"
              value={form.email}
              onChange={(e) =>
                setForm({
                  ...form,
                  email: e.target.value
                })
              }
              required
            />

          </div>

          <div className="input-group">

            <label>
              Password
            </label>

            <input
              type="password"
              placeholder="Enter password"
              value={form.password}
              onChange={(e) =>
                setForm({
                  ...form,
                  password: e.target.value
                })
              }
              required
            />

          </div>

          <button
            className="btn"
            type="submit"
          >
            Create Account
          </button>

        </form>

        <div className="link">

          <Link to="/">
            Already have an account?
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Register;