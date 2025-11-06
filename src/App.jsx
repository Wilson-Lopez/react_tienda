import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Entities from "./pages/Entities";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/entities" element={<Entities />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
