import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [user, setUser] = useState({
    first_name: "",
    last_name: "",
    email: "",
    password: "",
  });
  const [img, setImg] = useState(null);
  const [error, setError] = useState({});
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validation = () => {
    let error = {};
    if (!user.first_name) {
      error.first_name = "First name field can't be empty";
    }
    if (!user.last_name) {
      error.last_name = "Last name field can't be empty";
    }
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
    if (name === "first_name") {
      if (value.trim().length === 0) {
        setUser({ ...user, first_name: "" });
        setError({ ...error, first_name: "First name is required" });
      } else {
        setUser({ ...user, first_name: value.trim() });
        setError({ ...error, first_name: "" });
      }
    }
    if (name === "last_name") {
      if (value.trim().length === 0) {
        setUser({ ...user, last_name: "" });
        setError({ ...error, last_name: "Last name is required" });
      } else {
        setUser({ ...user, last_name: value.trim() });
        setError({ ...error, last_name: "" });
      }
    }
    if (name === "email") {
      if (value.trim().length === 0) {
        setUser({ ...user, email: "" });
        setError({ ...error, email: "Email is required" });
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
    const formData = new FormData();
    formData.append("first_name", user.first_name);
    formData.append("last_name", user.last_name);
    formData.append("email", user.email);
    formData.append("password", user.password);
    if (img) {
      formData.append("profile_pic", img);
    }

    try {
      const response = await axios.post(
        "https://wtsacademy.dedicateddevelopers.us/api/user/signup",
        formData
      );
      if (response.status === 200) {
        setMessage(
          response.data.message || "User is registered successfully"
        );
        localStorage.setItem("first_name", user.first_name);
        navigate("/login");
        setUser({
          first_name: "",
          last_name: "",
          email: "",
          password: "",
        });
        setImg(null);
        setError({});
      } else {
        setMessage("Something went wrong. Please try again");
      }
    } catch (err) {
      if (err?.response?.data?.message) {
        setMessage(`Error: ${err.response.data.message}`);
      } else {
        setMessage(
          "There must be some network issue or server error"
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = (e) => {
    setImg(e.target.files[0]);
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
              Create Account
            </h2>
            <p className="text-gray-500 mt-2">
              Register to get started
            </p>
          </div>

          <div>
            <label
              htmlFor="first_name"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              First Name
            </label>
            <input
              type="text"
              name="first_name"
              id="first_name"
              value={user.first_name}
              onChange={postUserData}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
            <span className="text-sm text-red-500 mt-1 block">
              {error?.first_name}
            </span>
          </div>

          <div>
            <label
              htmlFor="last_name"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Last Name
            </label>
            <input
              type="text"
              name="last_name"
              id="last_name"
              value={user.last_name}
              onChange={postUserData}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
            <span className="text-sm text-red-500 mt-1 block">
              {error?.last_name}
            </span>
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

          <div>
            <label
              htmlFor="img"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Profile Picture
            </label>
            <input
              type="file"
              name="img"
              id="img"
              accept="image/*"
              onChange={handleImageChange}
              className="w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-blue-50 file:text-blue-700 file:font-medium hover:file:bg-blue-100 cursor-pointer"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-200 disabled:bg-blue-400 disabled:cursor-not-allowed shadow-md"
          >
            {loading ? "Registering" : "Submit"}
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