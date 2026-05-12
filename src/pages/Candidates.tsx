import React, { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, ExternalLink } from 'lucide-react';
import axios from 'axios';

const mockCandidates = [
  { id: 1, name: 'David Lee', email: 'david@test.com', phone: '123-456-7890', jobDes: 'Senior Frontend Developer', status: 'Interviewing' },
  { id: 2, name: 'Emma Wilson', email: 'emma@test.com', phone: '987-654-3210', jobDes
: 'Financial Analyst', status: 'Hired' },
];

const Candidates: React.FC = () => {
  const [candidates,setCandidate] = useState(mockCandidates);
  

  useEffect(()=>{
    (async()=>{
      let c = await axios.get("http://localhost:4001/candidate")
      console.log(c)
      if(c.status){
        setCandidate(c.data)
      }else{
        console.log("Error while fetching data")
      }
    })()
  },[])

  const validateForm =()=>{}
  const handleSubmit =(e:React.FormEvent)=>{
    e.preventDefault()
    let isValid = validateForm()
    console.log(isValid)
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Candidate Management</h2>
          <p>Track candidates and their statuses</p>
        </div>
        <button className="btn btn-primary" type='submit' onSubmit={handleSubmit}>
          <Plus size={18} /> Add Candidate
        </button>
      </div>

      <div className="card">
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Candidate Name</th>
                <th>Contact Info</th>
                <th>Job Description</th>
                <th>Status</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {candidates.map(c => (
                <tr key={c.id}>
                  <td style={{ fontWeight: 500 }}>{c.name}</td>
                  <td>
                    <div className="flex flex-col gap-1">
                      <span style={{ fontSize: '0.875rem' }}>{c.email}</span>
                      <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{c.phone}</span>
                    </div>
                  </td>
                  <td>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)' }}>
                      {c.jobDes
} <ExternalLink size={14} />
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${c.status === 'Hired' ? 'badge-success' : 'badge-warning'}`}>
                      {c.status}
                    </span>
                  </td>
                  <td className="text-right">
                    <div className="flex justify-end gap-2">
                      <button className="btn btn-secondary btn-sm" style={{ padding: '0.4rem' }}>
                        <Edit2 size={16} />
                      </button>
                      <button className="btn btn-danger btn-sm" style={{ padding: '0.4rem' }}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Candidates;
