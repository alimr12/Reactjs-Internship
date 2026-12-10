
import React from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-primary px-6 py-5 text-white">
      <div className="mx-auto flex max-w-6xl justify-between">
        <h1 className="text-2xl font-bold">API Posts Explorer</h1>
        <div className="flex gap-6">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/posts">Posts</NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
