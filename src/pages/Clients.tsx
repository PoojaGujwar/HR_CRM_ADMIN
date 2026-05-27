import React, { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, Search } from 'lucide-react';
import axios from 'axios';

const mockClients = [
  { id: 1, name: 'Tech Solutions Inc', companyType: 'IT', state: 'California', city: 'San Francisco', contact: 'john@techsol.com' },
  { id: 2, name: 'Global Finance', companyType: 'Finance', state: 'New York', city: 'New York', contact: 'sarah@globalfin.com' },
];

type country ={id:Number,name:String}

const Clients: React.FC = () => {
  const [clients,setClients] = useState(mockClients);
  const [searchTerm, setSearchTerm] = useState('');
  const [country,setCountry] = useState<country[]>([]);
  const [state, setState] = useState([])
  const [showModal, setShowModal] = useState(false);
  const [editingClient, setEditingClient] = useState<any>(null);
  const [formData, setFormData] = useState({name:"",contact:"",state:"",city:"",companyType:""})
  const [errors,setErrors] = useState({name:"",contact:"",state:"",city:"",companyType:""})

  useEffect(()=>{
    (async()=>{
      let c = await axios.get("http://localhost:4001/client")
      let country = await axios.get("http://localhost:4001/countries")
      console.log(country.data)

      if(country.status === 202){
      setCountry(country.data);
      }

      //state
      // let s = await axios.get("http://localhost:4001/states")
      // console.log(s)

      // console.log(c)
      if(c.status){
        setClients(c.data)
      }
      else{
        console.log("Something wrong")
      }
    })()
  },[])

  useEffect(()=>{
    if(editingClient){
      setFormData(editingClient)
    }
  },[editingClient])

const filteredClients =clients.filter(c=>
    c.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const getData =(e:React.ChangeEvent<HTMLSelectElement | HTMLInputElement | HTMLTextAreaElement>)=>{
    const {name,value} = e.currentTarget;
    setFormData((prev)=>({...prev,[name]:value}))
    setErrors((prev)=>({...prev,[name]:""}))
  }
  const validateForm =()=>{
    let errorMess ={
      name:"",companyType:"",state:"",city:"",contact:""
    }
    let isValid = true;
    if(formData.name === "" ){
      errorMess.name ="Name is require"
      isValid = false
    }else if(formData.name.length < 3){
      errorMess.name = "Minimun 3 characters required"
      isValid = false
    }
    if(formData.companyType === ""){
      errorMess.companyType = "Company type is required"
      isValid = false;
    }
    if(formData.state ===""){
      errorMess.state = "State is required"
      isValid = false
    }
    if(formData.city === ""){
      errorMess.city = "City is required"
      isValid = false
    }
    if(formData.contact === ""){
      errorMess.contact = "Contact is required"
      isValid = false
    }else if(formData.contact.length < 10 || formData.contact.length > 10){
      errorMess.contact = "Contact length is Invalid"
      isValid = false
    }
    setErrors(errorMess)
    return isValid
  }
const handleSubmit =async(e:React.FormEvent)=>{
  e.preventDefault();
 let isValid = validateForm()
 if(!isValid) return;
 try {
  if(editingClient){
    const res = await axios.put(`http://localhost:4001/client/${editingClient.id}`,formData)
    if(res.status ===200){
      console.log(res.data)
      setClients((prev) =>
        prev.map((c) =>
          c.id === editingClient.id
            ? res.data.data
            : c
        ))
    }
     setFormData({name:"",contact:"",state:"",city:"",companyType:""})
    setShowModal(false)
  }else{
  const res = await axios.post("http://localhost:4001/client",formData)
  console.log(res)
  if(res.status === 201){
    console.log(res.data)
    setClients((prev)=>[...prev,res.data])
  }
  setShowModal(false)
  setFormData({name:"",contact:"",state:"",city:"",companyType:""})
  setErrors({name:"",contact:"",state:"",city:"",companyType:""})
 }}catch (error) {
  console.log(error)
  alert("Something went wrong")
 }

}
const handleDelete =async(id:number)=>{
  const confirmDelete = window.confirm("Are you sure you want to delete this employee?");
  if(!confirmDelete) return
try {
  const res = await axios.delete(`http://localhost:4001/client/${id}`)
  console.log(res)
  if(res.status === 200){
    setClients((prev)=>prev.filter((val)=>val.id !== id))
  }
} catch (error) {
  console.log(error);
  alert("Something went wrong while deleting client")
}

}
  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Client Management</h2>
          <p>Manage your clients and their details</p>
        </div>
        <button className="btn btn-primary" onClick={() => { setEditingClient(null); setShowModal(true);  }}>
          <Plus size={18} /> Add Client
        </button>
      </div>

      <div className="card">
        <div className="flex justify-between items-center mb-6">
          <div className="input-group" style={{ marginBottom: 0, width: '300px', flexDirection: 'row', alignItems: 'center' }}>
            <Search size={18} style={{ color: 'var(--text-muted)', position: 'absolute', marginLeft: '10px' }} />
            <input 
              type="text" 
              className="input-field w-full" 
              placeholder="Search clients..." 
              style={{ paddingLeft: '35px' }}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Client Name</th>
                <th>Company Type</th>
                <th>Location</th>
                <th>Contact</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredClients.map(c => (
                <tr key={c.id}>
                  <td style={{ fontWeight: 500 }}>{c.name}</td>
                  <td><span className="badge badge-primary">{c.companyType}</span></td>
                  <td>{c.city}, {c.state}</td>
                  <td>{c.contact}</td>
                  <td className="text-right">
                    <div className="flex justify-end gap-2">
                      <button className="btn btn-secondary btn-sm" style={{ padding: '0.4rem' }} onClick={() => { setEditingClient(c); setShowModal(true); }}>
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
              <h3>{editingClient ? 'Edit Client' : 'Add New Client'}</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <form onSubmit={(e) => handleSubmit(e)}>
              <div className="modal-body">
                <div className="input-group">
                  <label>Company Name</label>
                  <input type="text" name='companyname' className="input-field" required value={formData?.name} onChange={getData}/>
                  {errors.name && <span style={{color:"red"}}>{errors.name}</span>}
                </div>
                <div className="input-group">
                  <label>Company Type</label>
                  <input type="text" name="companyType" className="input-field" required value={formData?.companyType} onChange={getData} />
                  {errors.companyType && <span style={{color:"red"}}>{errors.companyType}</span>}
                </div>
                <div className="input-group">
                  <label>Client Name</label>
                  <input type="text" name='name' className="input-field" required value={formData?.name} onChange={getData}/>
                  {errors.name && <span style={{color:"red"}}>{errors.name}</span>}
                </div>
                <div className="input-group">
                  <label>Email</label>
                  <input type="email" name="email" className="input-field" required value={formData?.companyType} onChange={getData} />
                  {errors.companyType && <span style={{color:"red"}}>{errors.companyType}</span>}
                </div>
                 <div className="input-group">
                  <label>Contact Details</label>
                  <input type="text" name="contact" className="input-field" required value={formData?.contact} onChange={getData}/>
                  {errors.contact && <span style={{color:"red"}}>{errors.contact}</span>}
                </div>
                <div className="input-group">
                  <label>Website</label>
                  <input type="text" name="website" className="input-field" required value={formData?.companyType} onChange={getData} />
                  {errors.companyType && <span style={{color:"red"}}>{errors.companyType}</span>}
                </div>
                <div className="input-group">
                  <label>Company address</label>
                  <textarea name="companyAddress" className="input-field" required value={formData?.companyType} onChange={getData} ></textarea>
                  {errors.companyType && <span style={{color:"red"}}>{errors.companyType}</span>}
                </div>
                
                {/* <div className="input-group">
                  <label>Country</label>
                  <select className="input-field"  onChange={getData} name='country'>
                    <option>select country</option>
                    {country && country.map((c,i)=><option value={Number(c.id)}>{c.name}</option>)}
                  </select>
                  <input type="text" name="companyType" className="input-field" required value={formData?.companyType} onChange={getData} />
                  {errors.companyType && <span style={{color:"red"}}>{errors.companyType}</span>}
                </div> */}
                <div className="grid grid-cols">
                  <div className="input-group">
                    <label>State</label>
                    <input type="text" name="state" className="input-field" required value={formData?.state} onChange={getData} />
                    {errors.state && <span style={{color:"red"}}>{errors.state}</span>}
                  </div>
                  <div className="input-group">
                    <label>City</label>
                    <input type="text" name='city' className="input-field" required value={formData?.city} onChange={getData}/>
                    {errors.city && <span style={{color:"red"}}>{errors.city}</span>}
                  </div>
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

export default Clients;
