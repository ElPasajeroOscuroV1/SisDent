import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard/admin" element={<Dashboard role="admin" />} />
        <Route path="/dashboard/reception" element={<Dashboard role="reception" />} />
        <Route path="/dashboard/doctor" element={<Dashboard role="doctor" />} />
      </Routes>
    </Router>
  );
}

export default App;
