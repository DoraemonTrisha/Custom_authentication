import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login({ setIsLoggedIn }) {
  const [user, setUser] = useState({
    email: "",
    password: "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validation = () => {
    let error = {};
    if (!user.email) {
      error.email = "Email field can't be empty";
    }
    if (!user.password) {
      error.password = "Password field can't be empty";
    }
    return error;
  };

  let name, value;
  const postUserData = (e) => {
    name = e.target.name;
    value = e.target.value;
    if (name === "email") {
      if (value.trim().length === 0) {
        setUser({ ...user, email: "" });
        setError({ ...error, email: "Email address is required" });
      } else {
        setUser({ ...user, email: value.trim() });
        setError({ ...error, email: "" });
      }
    }
    if (name === "password") {
      if (value.trim().length === 0) {
        setUser({ ...user, password: "" });
        setError({ ...error, password: "Password is required" });
      } else {
        setUser({ ...user, password: value.trim() });
        setError({ ...error, password: "" });
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(validation);
    setLoading(true);
    let data = {
      email: user.email,
      password: user.password,
    };
    try {
      const response = await axios.post(
        "https://wtsacademy.dedicateddevelopers.us/api/user/signin",
        data
      );
      if (response.status === 200) {
        setMessage(
          response.data.message || "User is logged in successfully"
        );
        localStorage.setItem("token", response.data.token);
        setIsLoggedIn(true);
        navigate("/");
        setUser({ email: "", password: "" });
        setError({});
      } else {
        setMessage("Something went wrong try again later");
      }
    } catch (err) {
      if (err?.response?.data?.message) {
        setMessage(`Error:${err.response.data.message}`);
      } else {
        setMessage("There must be some network error");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-12">
        <form
          action=""
          onSubmit={handleSubmit}
          className="w-full max-w-md bg-white p-8 sm:p-10 rounded-2xl shadow-xl space-y-6"
        >
          <div className="text-center mb-6">
            <h2 className="text-3xl font-bold text-gray-800">
              Welcome Back
            </h2>
            <p className="text-gray-500 mt-2">
              Login to your account
            </p>
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Email
            </label>
            <input
              type="email"
              name="email"
              id="email"
              value={user.email}
              onChange={postUserData}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
            <span className="text-sm text-red-500 mt-1 block">
              {error?.email}
            </span>
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Password
            </label>
            <input
              type="password"
              name="password"
              id="password"
              value={user.password}
              onChange={postUserData}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
            <span className="text-sm text-red-500 mt-1 block">
              {error?.password}
            </span>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-200 disabled:bg-blue-400 disabled:cursor-not-allowed shadow-md"
          >
            {loading ? "Logging in" : "Submit"}
          </button>

          {message && (
            <p
              className={`text-center text-sm font-medium ${
                message.toLowerCase().includes("success")
                  ? "text-green-600"
                  : "text-red-600"
              }`}
            >
              {message}
            </p>
          )}
        </form>
      </div>
    </>
  );
}