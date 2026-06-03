import React, { useState } from "react";
import axios from "axios";
import { useEffect } from "react";

interface Candidate {
  id: string;
  name: string;
  email: string;
  status?: string;
}


const Candidate:React.FC=()=>{
    const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [resume, setResume] = useState<File | null>(null);

  useEffect(() => {
    fetchCandidates();
  }, []);

  const fetchCandidates = async () => {
    try {
      const res = await axios.get("http://localhost:4001/candidate");

      if (res.status === 200) {
        setCandidates(res.data);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const updateStatus = (
    candidateId: string,
    status: string
  ) => {
    setCandidates((prev) =>
      prev.map((candidate) =>
        candidate.id === candidateId
          ? { ...candidate, status }
          : candidate
      )
    );
  };
    const saveStatus = async (
  candidateId: string,
  status?: string
) => {
  try {
    await axios.put(
      `http://localhost:4001/candidate/${candidateId}`,
      { status }
    );

    alert("Status Updated");
  } catch (error) {
    console.log(error);
  }
};
    return(
        <div className="card">
        <div className="card-header">
          <h3>Candidate List</h3>
        </div>
        {candidates?.map((candidate,i)=>(

       <div className="candidate-card" key={candidate.id}>
  <div className="candidate-header">
    <div>
      <h5>{i + 1}. {candidate.name}</h5>
      <p>{candidate.email}</p>
    </div>

    <span
      className={`status-badge ${
        candidate.status === "Selected"
          ? "selected"
          : candidate.status === "Rejected"
          ? "rejected"
          : "hold"
      }`}
    >
      {candidate.status || "Pending"}
    </span>
  </div>

  <div className="status-section">
    <label>
      <input
        type="radio"
        name={`status-${candidate.id}`}
        checked={candidate.status === "Hold"}
        onChange={() => updateStatus(candidate.id, "Hold")}
        className="text-gray"
      />
      Hold
    </label>

    <label>
      <input
        type="radio"
        name={`status-${candidate.id}`}
        checked={candidate.status === "Selected"}
        onChange={() => updateStatus(candidate.id, "Selected")}
      />
      Selected
    </label>

    <label>
      <input
        type="radio"
        name={`status-${candidate.id}`}
        checked={candidate.status === "Rejected"}
        onChange={() => updateStatus(candidate.id, "Rejected")}
      />
      Rejected
    </label>
  </div>

  <button
    className="btn btn-primary update-btn"
    onClick={() =>
      saveStatus(candidate.id, candidate.status)
    }
  >
    Update Status
  </button>
</div>
     
       ))}
      </div>
    )
}
export default Candidate