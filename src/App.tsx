import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import RaiseRequest from "./pages/RaiseRequest";
import Admin from "./pages/Admin";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/raise-request" element={<RaiseRequest />} />
        <Route path="/dashboard" element={<Admin />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;