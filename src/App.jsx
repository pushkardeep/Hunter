import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

// Pages
import Landing from "./Pages/Landing";
import Contact from "./Pages/Contact";
import Privacy from "./Pages/Privacy";
import About from "./Pages/About";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<Landing />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<Privacy />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
