import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Navbar from "./components/Navbar";
import Feedback from "./pages/Feedback";

function App() {
  return (
    <BrowserRouter>
      <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Feedback />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </>
    </BrowserRouter>
  );
}

export default App;
