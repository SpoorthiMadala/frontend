import { useState } from "react";
import API from "../api.js";
import { useNavigate, Link } from "react-router-dom";

function Login({ setRole }) {
  const [form, setForm] = useState({ email: "", password: "", role: "mentee" });
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      setRole(res.data.role);

      if (res.data.role === "mentee") navigate("/mentee");
      
      if (res.data.role === "mentor") {
  localStorage.setItem("mentorId", res.data.id); // Ensure this is set
  navigate("/mentor");
}

    } catch (err) {
      alert(err.response.data.error);
    }
  };

  return (
    <div className="card p-4 shadow-sm">
      <h3>Login</h3>
      <form onSubmit={handleSubmit}>
        <input
          className="form-control my-2"
          placeholder="Email"
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          className="form-control my-2"
          placeholder="Password"
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <select
          className="form-control my-2"
          name="role"
          value={form.role}
          onChange={handleChange}
        >
          <option value="mentee">Mentee</option>
          <option value="mentor">Mentor</option>
        </select>
        <button className="btn btn-primary mt-2" type="submit">Login</button>
      </form>
      <p className="mt-3">
        Don't have an account? <Link to="/">Register here</Link>
      </p>
    </div>
  );
}

export default Login;
