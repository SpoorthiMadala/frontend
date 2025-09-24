import { useState, useEffect } from "react";
import API from "../api.js";

function MenteeHome() {
  const [mentors, setMentors] = useState([]);

  useEffect(() => {
    const fetchMentors = async () => {
      try {
        const res = await API.get("/mentors");
        setMentors(res.data); // includes isActive
      } catch (err) {
        console.log(err);
      }
    };

    fetchMentors();

    // Optional: poll every 5 seconds to see live changes
    const interval = setInterval(fetchMentors, 5000);
    return () => clearInterval(interval);
  }, []);

  const bookNow = (mentor) => {
    if (mentor.isActive) alert(`You booked ${mentor.name}!`);
    else alert(`${mentor.name} is not active right now.`);
  };

  return (
    <div>
      <h2>Welcome, Mentee!</h2>
      <p>Active mentors (book now if available):</p>
      <div className="row">
        {mentors.map(m => (
          <div key={m._id} className="col-md-4 my-2">
            <div className="card p-3 shadow-sm">
              <h5>{m.name}</h5>
              <p>College: {m.college}</p>
              <p>State: {m.state}</p>
              <p>Rating: {m.rating || "N/A"}</p>
              <p>Status: {m.isActive ? "🟢 Active" : "🔴 Inactive"}</p>
              <button className="btn btn-primary" onClick={() => bookNow(m)}>
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MenteeHome;
