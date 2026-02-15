import React from "react";
import { Quote } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Navigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

const Login = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  if (token) {
    return <Navigate to="/dashboard" />;
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "https://expense-tracker-1pm5.onrender.com/api/auth/login",
        formData,
      );

      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (error) {
      alert(error.response?.data?.message || "Invalid credentials");
    }
  };

  return (
    <div className="flex justify-center items-center">
      <div className="w-1/2 bg-linear-to-r from-emerald-900 to-green-800 h-screen flex items-start flex-col font-sans p-10">
        <Link
          to="/"
          className="text-2xl text-white text-center italic font-semibold"
        >
          SPENDWISE
        </Link>
        <Quote size={56} strokeWidth={2} className="mt-20" />
        <h1 className="text-white text-4xl mt-10 font-semibold leading-snug">
          Financial freedom is <br />
          available to those who
          <br /> learn about it and work for it.
        </h1>
        <p className="mt-10 text-white self-center pl-80">- Robert Kiyoski</p>
      </div>
      <div className="w-1/2 h-screen flex items-center justify-center flex-col font-sans p-10">
        <h1 className="text-3xl font-light text-black text-start">
          Welcome back
        </h1>
        <p className="text-gray-700">
          Please enter your details to sign in to your account
        </p>
        <form className="w-6/12 flex flex-col mt-5" onSubmit={handleSubmit}>
          <label className="block text-gray-700 mt-5">Email</label>
          <input
            type="email"
            className="w-full p-2 border border-gray-300 rounded mt-2 outline-none focus:ring-2 focus:ring-green-500"
            name="email"
            onChange={handleChange}
          />
          <label className="block text-gray-700 mt-5">Password</label>
          <input
            type="password"
            className="w-full p-2 border border-gray-300 rounded mt-2 outline-none focus:ring-2 focus:ring-green-500"
            name="password"
            onChange={handleChange}
          />
          <button className="bg-[#13ed81] text-base text-[#11231b] px-4 py-2 rounded-lg cursor-pointer font-semibold font-sans mt-5 self-center">
            Sign In
          </button>
        </form>
        <h4 className="mt-5 text-gray-700">
          Don't have an account?{" "}
          <Link to="/signup" className="text-[#13ed81] font-semibold">
            Sign Up
          </Link>
        </h4>
      </div>
    </div>
  );
};

export default Login;
