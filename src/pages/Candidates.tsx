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
  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData] = useState({name:"",email:"",contact:"",jobDes:"",status:"",date:""})
  // const [errors, setErrors] = useState(null)
  const [editingCandidate, setEditingCandidate] = useState<any>(null)
  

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
  useEffect(()=>{
    if(editingCandidate){
    setFormData(editingCandidate)}
    else{
setFormData({
      name: "",
      email: "",
      contact: "",
      jobDes: "",
      status: "",
      date:""
    })
    }
   
  } ,
    [editingCandidate])
  const getData =(e:React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>)=>{
     const {name,value} = e.currentTarget;
    setFormData((prev)=>({...prev,[name]:value}))

  }

  const handleSubmit =async(e:React.FormEvent)=>{
    e.preventDefault()

    if(formData.name !=="" && formData.email!==""){
      try {
        if(editingCandidate){
          const res = await axios.put(`http://localhost:4001/candidate/${editingCandidate.id}`,formData)
          console.log(res)
          setCandidate((prev)=>
            prev.map((val)=>val.id === editingCandidate.id?res.data:val)
          )
          setShowModal(false)
          setFormData({name:"",email:"",contact:"",jobDes:"",status:"",date:""})
        }else{
          const res = await axios.post("http://localhost:4001/candidate",formData)
          console.log(res.data)
          if(res.status === 201){
          setCandidate((prev)=>([...prev,res.data]))
          }
          setFormData({name:"",email:"",contact:"",jobDes:"",status:"",date:""})
        }
         setShowModal(false)
      } catch (error) {
        console.log(error)
      }
     
    }
   
  }
  const handleDelete =async(id:number)=>{
    const confirm = window.confirm("Are you sure you want to delete candidate information?")
    if(!confirm) return;
    try {
      const res = await axios.delete(`http://localhost:4001/candidate/${id}`)
      console.log(res)
      setCandidate((prev)=>prev.filter((val)=>val.id !== id))
    } catch (error) {
      console.log(error)

    }
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Candidate Management</h2>
          <p>Track candidates and their statuses</p>
        </div>
        <button className="btn btn-primary" type='submit' onClick={()=>setShowModal(true)}>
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
                      <button className="btn btn-secondary btn-sm" style={{ padding: '0.4rem' }} onClick={()=>{setShowModal(true), setEditingCandidate(c)}}>
                        <Edit2 size={16} />
                      </button>
                      <button className="btn btn-danger btn-sm" style={{ padding: '0.4rem' }} onClick={()=>handleDelete(c.id)}>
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
              <h3>{editingCandidate ? 'Edit Client' : 'Add New Client'}</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <form onSubmit={(e) => handleSubmit(e)}>
              <div className="modal-body">
                <div className="input-group">
                  <label>Candidate Name</label>
                  <input type="text" name='name' className="input-field" required value={formData?.name} onChange={getData}/>
    
                </div>
                <div className="input-group">
                  <label>Email</label>
                  <input type="email" name="email" className="input-field" required value={formData?.email} onChange={getData} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="input-group">
                    <label>Contact</label>
                    <input type="text" name="contact" className="input-field" required value={formData?.contact} onChange={getData} />
                  </div>
                  <div className="input-group">
                    <label>Status</label>
                    {/* <input type="text" name='status' className="input-field" required value={formData?.status} onChange={getData}/> */}
                    <select className="input-field" required name="status" value={formData?.status} onChange={getData}>
                      <option value="">Select status</option>
                      <option value="Pending">Pending</option>
                      <option value="Completed">Rejected</option>
                      <option value="Incomplete">Selected</option>
                    </select>
                  </div>
                </div>
                <div className="input-group">
                  <label>Job Description</label>
                  <textarea name="jobDes" className="input-field" required  value={formData?.jobDes} onChange={getData}></textarea>
                 
                </div>
                 <div className="input-group">
                  <label>Apply Date</label>
                   <input type="date" name="date" className="input-field" required value={formData?.date} onChange={getData} />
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

export default Candidates;
