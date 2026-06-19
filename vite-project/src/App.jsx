import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./Pages/Dashboard";
import Booking from "./Pages/Booking";
import FloorMap from "./Pages/FloorMap";
import Analytics from "./Pages/Analytics";
import Settings from "./Pages/Settings";

import PageTransition from "./Components/PageTransition";

import "./App.css";

function App() {
  return (
    <BrowserRouter>

      {/* GSAP Page Transition */}
      <PageTransition />

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/floormap" element={<FloorMap />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;