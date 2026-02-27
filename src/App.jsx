import React from 'react'
import './App.css'
import { Routes, Route } from "react-router-dom";

import { useState } from "react";
import Home from './Components/Home';
import Counter from './Components/Counter';

/*
  State is lifted to App level
  So it persists while navigating between pages
*/

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route
        path="/counter"
        element={<Counter count={count} setCount={setCount} />}
      />
    </Routes>
  );
}
