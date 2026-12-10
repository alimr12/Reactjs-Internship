
import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="rounded-xl bg-white p-8 text-center shadow-md">
      <h2 className="text-3xl font-bold text-gray-800">
        Welcome to API Posts Explorer
      </h2>
      <p className="mt-4 text-gray-500">
        Fetch and explore posts using React Hooks.
      </p>
      <Link
        to="/posts"
        className="mt-6 inline-block rounded-lg bg-primary px-6 py-3 text-white"
      >
        Explore Posts
      </Link>
    </div>
  );
}

export default Home;
