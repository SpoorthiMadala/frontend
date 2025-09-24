import { useState, useEffect } from "react";
import API from "../api.js";
import PayMentor from "./PayMentor.jsx";

function MentorList() {
  const [mentors, setMentors] = useState([]);
  const [selectedMentor, setSelectedMentor] = useState(null);

  useEffect(() => {
    const fetchMentors = async () => {
      try {
        const res = await API.get("/mentors"); // create this route if needed
        setMentors(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchMentors();
  }, []);

  return (
    <div>
      <h3>Top Mentors</h3>
      <div className="row">
        {mentors.map((m) => (
          <div key={m._id} className="col-md-4 my-2">
            <div className="card p-3 shadow-sm">
              <h5>{m.name}</h5>
              <p>College: {m.college}</p>
              <p>State: {m.state}</p>
              <p>Rating: {m.rating}</p>
              <button className="btn btn-success" onClick={() => setSelectedMentor(m)}>Pay</button>
            </div>
          </div>
        ))}
      </div>

      {selectedMentor && (
        <PayMentor mentor={selectedMentor} onClose={() => setSelectedMentor(null)} />
      )}
    </div>
  );
}

export default MentorList;
