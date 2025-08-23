import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between">
      <div className="text-xl font-bold">🤖 AI Chatbot</div>
      <div className="flex space-x-4">
        <NavLink
          to="/login"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
        >
          Login
        </NavLink>
        <NavLink
          to="/register"
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
        >
          Register
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
