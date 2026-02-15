import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="bg-[#11231b] flex items-center justify-between p-4 font-sans font-semibold">
      <Link to="/">
        <h1 className="text-xl text-white">Spendwise-Expense Tracker</h1>
      </Link>
      <div className="mr-3">
        <Link to="/login">
          <button className=" text-white text-sm px-4 py-2 rounded-md mr-2 cursor-pointer ">
            Login
          </button>
        </Link>
        <Link to="/signup">
          <button className="bg-[#13ed81] text-sm text-[#11231b] px-4 py-2 rounded-sm cursor-pointer">
            Sign Up
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
