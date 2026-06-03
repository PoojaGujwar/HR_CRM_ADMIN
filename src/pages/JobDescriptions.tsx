import React, { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import axios from 'axios';
import Clients from './Clients';

const mockJDs = [
  { id: 1, title: 'Senior Frontend Developer', client: 'Tech Solutions Inc', requirements: 'React, TypeScript, 5+ years exp', 
employee: 'Alice Smith' },
  { id: 2, title: 'Financial Analyst', client: 'Global Finance', requirements: 'Excel, Modeling, 3+ years exp', 
employee
: 'Bob Jones' },
];


const JobDescriptions: React.FC = () => {
  type Client = {
  id: number;
  name: string;
};

type Employee = {
  id: number;
  name: string;
  isDelete:Boolean;
}
  const [jds,setJobs] = useState(mockJDs);
  const [cName,setCName] = useState<Client[]>([])
  const [eName, setEName] = useState<Employee[]>([])
  const [showModal, setShowModal] = useState(false);
  const [editingJD, setEditingJD] = useState<any>(null);
  const [formData, setFormData] = useState({title:"",client:"", requirements:"",employee:""})

  useEffect(()=>{
    (async()=>{
      let d = await axios.get("http://localhost:4001/jobDes");
      let cName = await axios.get("http://localhost:4001/client")
     let eName = await axios.get("http://localhost:4001/employee")

      if(d.status || cName.status){
        setJobs(d.data)
        setCName(cName.data)
        setEName(eName.data)
      }else{
        console.log("Error while fetching data")
      }
    })()
  },[])
useEffect(()=>{
setFormData(editingJD)
},[editingJD])
  const getInput =(e:React.ChangeEvent<HTMLSelectElement | HTMLInputElement | HTMLTextAreaElement>)=>{
    const {name, value} = e.currentTarget;
    setFormData((prev)=>({...prev,[name]:value}))
  }

  const handleSubmit =async(e:React.FormEvent)=>{
  e.preventDefault();
  if(formData.title !=='' && formData.client!==""&&formData.requirements !=="" && formData.employee!==""){
    try {
      if(editingJD){
        const res = await axios.put(`http://localhost:4001/jobDes/${editingJD.id}`, formData)
        console.log(res.data)

        setJobs((prev)=>prev.map((v)=>v.id === editingJD.id ? res.data:v))
        setShowModal(false)
        setFormData({title:"",client:"", requirements:"",employee:""})

      }else{
      const res = await axios.post(`http://localhost:4001/jobDes`,formData)
      console.log(res.data)
      if(res.status === 201){
        setJobs((prev)=>([...prev,res.data]))
      }
      setShowModal(false)
      setFormData({title:"",client:"",requirements:"",employee:""})
   } } catch (error) {
      console.log(error)
      alert("Something error while posting Job Description")
    }
  }else{
    alert("All filed are required")
  }
  }

  const handleDelete =async(id:number)=>{
    const confirmation = window.confirm("Are you sure you want to delete this job")
    if(!confirmation) return;
    try {
      const res = await axios.delete(`http://localhost:4001/jobDes/${id}`)
      console.log(res)
      setJobs((prev)=>prev.filter((val)=>val.id !== id))
    } catch (error) {
      console.log(error)
    }

  }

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
                      <button className="btn btn-danger btn-sm" onClick={()=>handleDelete(jd.id)} style={{ padding: '0.4rem' }}>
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
            <form onSubmit={(e) =>handleSubmit(e)}>
              <div className="modal-body">
                <div className="input-group">
                  <label>Job Title </label>
                  <input type="text" className="input-field" required name="title" value={formData?.title} onChange={getInput} />
                </div>
                <div className="input-group">
                  <label>Assign Employee</label>
                  <select className="input-field" required name="employee" value={formData?.employee || ''} onChange={getInput}>
                    <option value="" disabled>Select Employee</option>
                    {eName?.filter((v)=>!v.isDelete).map((ename)=>(
                     <option value={ename.id}>{ename.name}</option>
                    ))
                  }
                  </select>
                </div>
                <div className="input-group">
                  <label>Client</label>
                  <select className="input-field" required name="client" value={formData?.client || ''} onChange={getInput}>
                    <option value="" disabled>Select Client</option>
                    {cName && cName.map((c)=><option value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div className="input-group">
                  <label>Job Description || Requirement Details</label>
                  <textarea className="input-field" rows={3} required name="requirements" value={formData?.requirements} onChange={getInput}></textarea>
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
