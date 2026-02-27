import React from "react";
import { Link } from "react-router-dom";

/*
  Simple navigation page
*/

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100">
      <h1 className="text-2xl font-bold mb-4">Home Page</h1>

      <Link
        to="/counter"
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Go to Counter
      </Link>
    </div>
  );
}