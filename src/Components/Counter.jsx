import React from "react";
import { useEffect } from "react";
import { Link } from "react-router-dom";

/*
  Counter Logic:
  - Starts automatically
  - Stops at 10
  - Resets if completed
  - Pauses when navigating away
*/

export default function Counter({ count, setCount }) {

  useEffect(() => {

    // If completed → reset
    if (count >= 10) {
      setCount(0);
      return;
    }

    const intervalId = setInterval(() => {
      setCount((prev) => prev + 1);
    }, 1000);

    // Cleanup function
    return () => {
      clearInterval(intervalId);
    };

  }, [count, setCount]);

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100">
      
      <h1 className="text-3xl font-bold mb-6">
        Counter: {count}
      </h1>

      <Link
        to="/"
        className="bg-red-500 text-white px-4 py-2 rounded"
      >
        Go Back Home
      </Link>
    </div>
  );
}