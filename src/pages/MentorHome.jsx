import { useState, useEffect } from "react";
import API from "../api.js";

function MentorHome() {
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    // On load, fetch mentor status
    const fetchStatus = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await API.get("/mentors"); // fetch all mentors
        const mentorId = localStorage.getItem("mentorId");
        const me = res.data.find(m => m._id === mentorId);
        if (me) setIsActive(me.isActive);
      } catch (err) {
        console.log(err);
      }
    };
    fetchStatus();
  }, []);

  const toggleActivation = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await API.post(
        "/mentors/toggle-activation",
        {}, // no need to send mentorId, backend reads from JWT
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setIsActive(res.data.isActive);
    } catch (err) {
      console.log(err);
      alert("Error toggling activation");
    }
  };

  return (
    <div>
      <h2>Welcome, Mentor!</h2>
      <p>Toggle your availability for mentees:</p>
      <button className={`btn ${isActive ? "btn-success" : "btn-secondary"}`} onClick={toggleActivation}>
        {isActive ? "Active ✅" : "Inactive ❌"}
      </button>
      <p className="mt-3">When active, mentees can book you immediately.</p>
    </div>
  );
}

export default MentorHome;
