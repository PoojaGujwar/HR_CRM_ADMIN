import React, { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import axios from 'axios';

const mockJDs = [
  { id: 1, title: 'Senior Frontend Developer', client: 'Tech Solutions Inc', requirements: 'React, TypeScript, 5+ years exp', 
employee: 'Alice Smith' },
  { id: 2, title: 'Financial Analyst', client: 'Global Finance', requirements: 'Excel, Modeling, 3+ years exp', 
employee
: 'Bob Jones' },
];

const JobDescriptions: React.FC = () => {
  const [jds,setJobs] = useState(mockJDs);
  const [cName,setCName] = useState([])
  const [eName, setEName] = useState([])
  const [showModal, setShowModal] = useState(false);
  const [editingJD, setEditingJD] = useState<any>(null);

  useEffect(()=>{
    (async()=>{
      let d = await axios.get("http://localhost:4001/jobDes");
      let cName = await axios.get("http://localhost:4001/client")
     let eName = await axios.get("http://localhost:4001/employee")
     console.log(cName,"NAME",eName)

      if(d.status || cName.status){
        setJobs(d.data)
        setCName(cName.data)
        setEName(eName.data)
      }else{
        console.log("Error while fetching data")
      }
    })()
  },[])

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Job Descriptions</h2>
          <p>Manage requirements and employee assignments</p>
        </div>
        <button className="btn btn-primary" onClick={() => { setEditingJD(null); setShowModal(true); }}>
          <Plus size={18} /> Add Job Description
        </button>
      </div>

      <div className="card">
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Job Title</th>
                <th>Client</th>
                <th>Requirements</th>
                <th>Assigned Employee</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {jds.map(jd => (
                <tr key={jd.id}>
                  <td style={{ fontWeight: 500, color: 'var(--primary)' }}>{jd.title}</td>
                  <td>{jd.client}</td>
                  <td>
                    <div style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {jd.requirements}
                    </div>
                  </td>
                  <td><span className="badge badge-success">{jd.employee}</span></td>
                  <td className="text-right">
                    <div className="flex justify-end gap-2">
                      <button className="btn btn-secondary btn-sm" style={{ padding: '0.4rem' }} onClick={() => { setEditingJD(jd); setShowModal(true); }}>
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

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>{editingJD ? 'Edit Job Description' : 'Add New JD'}</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); setShowModal(false); }}>
              <div className="modal-body">
                <div className="input-group">
                  <label>Job Title</label>
                  <input type="text" className="input-field" required defaultValue={editingJD?.title} />
                </div>
                <div className="input-group">
                  <label>Client</label>
                  <select className="input-field" required defaultValue={editingJD?.client || ''}>
                    <option value="" disabled>Select Client</option>
                    <option value="Tech Solutions Inc">Tech Solutions Inc</option>
                    <option value="Global Finance">Global Finance</option>
                  </select>
                </div>
                <div className="input-group">
                  <label>Requirement Details</label>
                  <textarea className="input-field" rows={3} required defaultValue={editingJD?.requirements}></textarea>
                </div>
                <div className="input-group">
                  <label>Assign Employee</label>
                  <select className="input-field" required defaultValue={editingJD?.assignedTo || ''}>
                    <option value="" disabled>Select Employee</option>
                    {/* {eName ? eName.map((ename)=>(
                     <option value="Alice Smith" key={ename.id}>{ename}</option>
                    )):""
} */}
                    
                    <option value="Bob Jones">Bob Jones</option>
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobDescriptions;
