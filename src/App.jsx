import Header from "./components/Header";
import Home from "./pages/Home";
import Gallery from "./pages/Gallery";
import Newborn from "./pages/Newborn";
import Maternity from "./pages/Maternity";
import Family from "./pages/Family";
import CakeSmash from "./pages/CakeSmash";
import Contact from "./pages/Contact";
import "./App.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/newborn" element={<Newborn />} />
        <Route path="/maternity" element={<Maternity />} />
        <Route path="/family" element={<Family />} />
        <Route path="/cakesmash" element={<CakeSmash />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
