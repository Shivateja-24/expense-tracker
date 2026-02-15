import React from "react";
import Navbar from "../components/Navbar";
import { Dot, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Navigate } from "react-router-dom";

const Landing = () => {
  const token = localStorage.getItem("token");

  if (token) {
    return <Navigate to="/dashboard" />;
  }
  return (
    <div>
      <Navbar />
      <div className="bg-linear-to-br from-emerald-900 to-green-800 h-[90.3vh] flex items-center justify-center flex-col font-sans">
        <div className="flex items-center bg-[#113a25] mb-10 p-1 rounded-full">
          <Dot size={30} strokeWidth={5} color="#11a45a" />
          <p className="text-[#11a45a] pr-2 text-sm font-semibold">
            SMART FINANCE TRACKING
          </p>
        </div>
        <h1 className="text-8xl text-white font-bold text-center">
          Take Control of <br />
          <span className="text-emerald-400">Your Finances</span>
        </h1>
        <h4 className="text-gray-900 text-xl mt-10 text-center font-semibold">
          Effortlessly track spending, set budget and achieve your financial
          goals with SpendWise.
          <br />
          Your all-in-one solution for smart money management.
        </h4>
        <div className="mt-10 ">
          <Link
            to="/signup"
            className="bg-[#13ed81] text-lg text-[#11231b] px-4 py-2 rounded-lg cursor-pointer font-semibold font-sans"
          >
            Get Started
          </Link>
          <div className="flex items-center bg-[#113a25] mt-10 p-1 rounded-full">
            <Dot size={30} strokeWidth={5} color="#11a45a" />
            <a
              href="https://github.com/Shivateja-24/expense-tracker"
              target="_blank"
              className="text-[#11a45a] pr-2 text-sm font-semibold"
            >
              Github
            </a>
            <ArrowUpRight size={18} color="white" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
