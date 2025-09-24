import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import Register from "./pages/Register.jsx";
import Login from "./pages/Login.jsx";
import MenteeHome from "./pages/MenteeHome.jsx";
import MentorHome from "./pages/MentorHome.jsx";
import MentorList from "./pages/MentorList.jsx";

function App() {
  const [theme, setTheme] = useState("light");
  const [role, setRole] = useState(localStorage.getItem("role") || null);

  useEffect(() => {
    document.body.className = theme + "-mode";
  }, [theme]);

  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setRole(null);
    window.location.href = "/login";
  };

  return (
    <Router>
      <nav className={`navbar navbar-expand-lg ${theme}-mode`}>
        <div className="container">
          <Link className="navbar-brand" to="/">CareerBridge</Link>
          <div>
            <button className="btn btn-outline-primary me-2" onClick={toggleTheme}>
              {theme === "light" ? "Dark Mode" : "Light Mode"}
            </button>
            {role && <button className="btn btn-danger" onClick={handleLogout}>Logout</button>}
          </div>
        </div>
      </nav>

      <div className="container mt-4">
        <Routes>
          {!role && <>
            <Route path="/" element={<Register />} />
            <Route path="/login" element={<Login setRole={setRole} />} />
          </>}
          
          {role === "mentee" && <>
            <Route path="/mentee" element={<MenteeHome />} />
            <Route path="/mentors" element={<MentorList />} />
          </>}

          {role === "mentor" && <>
            <Route path="/mentor" element={<MentorHome />} />
          </>}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
