import { useState } from "react";
import API from "../api.js";
import { useNavigate } from "react-router-dom";

function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "mentee", college: "", state: "" });
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await API.post("/auth/register", form);
      alert("Registered successfully! Login now.");
      navigate("/login");
    } catch (err) {
      alert(err.response.data.error);
    }
  };

  return (
    <div className="card p-4 shadow-sm">
      <h3>Register</h3>
      <form onSubmit={handleSubmit}>
        <input className="form-control my-2" placeholder="Name" name="name" value={form.name} onChange={handleChange} required />
        <input className="form-control my-2" placeholder="Email" type="email" name="email" value={form.email} onChange={handleChange} required />
        <input className="form-control my-2" placeholder="Password" type="password" name="password" value={form.password} onChange={handleChange} required />
        <select className="form-control my-2" name="role" value={form.role} onChange={handleChange}>
          <option value="mentee">Mentee</option>
          <option value="mentor">Mentor</option>
        </select>
        {form.role === "mentor" && (
          <>
            <input className="form-control my-2" placeholder="College" name="college" value={form.college} onChange={handleChange} required />
            <input className="form-control my-2" placeholder="State" name="state" value={form.state} onChange={handleChange} required />
          </>
        )}
        <button className="btn btn-primary mt-2" type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register;
