import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import RaiseRequest from "./pages/RaiseRequest";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/raise-request" element={<RaiseRequest />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;