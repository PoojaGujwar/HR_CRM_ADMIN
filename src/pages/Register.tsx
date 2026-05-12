import React ,{useState} from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";


const Register:React.FC=()=>{
    const [message, setMessage] = useState('')
     const navigate = useNavigate()
   const [formData, setFormData] = useState({
     name:'',email:'',password:'',city:'',state:'',country:''
   })
   const handleInputs =(e:React.ChangeEvent<HTMLInputElement>)=>{
   const {name, value} = e.target;
   setFormData((prev)=>({...prev,[name]:value}))
   }
   const handleSelect =(e:React.ChangeEvent<HTMLSelectElement>)=>{
   const {name, value} = e.target;
   setFormData((prev)=>({...prev,[name]:value}))
   }

   
   const handleSubmitBtn =async(e:React.FormEvent)=>{
    console.log(formData)
     e.preventDefault()
     if(formData.name =='' || formData.email == '' || formData.password==''||formData.city ==''){
       return setMessage("Invalid information")
     }
     try{
       const res = await axios.post('http://localhost:4001/register',formData)
       console.log(res)
       if(res.statusText=="OK" ){
        navigate("/employees")
       }
     }catch(error){
       console.log(error)
     }
   }
   
     return (
       <div className='container m-5'>
         <h3 className="text-center mb-6">Employee Register</h3>
         <form onSubmit={handleSubmitBtn}>
           {message && <p>{message}</p>}
           <div className="input-group">
             <label className='form-label'>Name</label>
             <input type='text' name="name" placeholder='Enter name' className="input-field" onChange={handleInputs}/>
           </div>
           <div className="input-group">
             <label className='form-label'>Email</label>
             <input type='text' name="email" placeholder='Enter email' className="input-field" onChange={handleInputs}/>
           </div>
           <div className="input-group">
             <label className='form-label'>Password</label>
             <input type='password' name="password" placeholder='*****' className="input-field" onChange={handleInputs}/>
           </div>
           <div className="input-group">
             <label className='form-label'>City</label>
             <select className='input-field' onChange={handleSelect} name='city'>
               <option value=''>select city</option>
               <option value="Ujjain">Ujjain</option>
               <option value="Dewas">Dewas</option>
               <option value="Bhopal">Bhopal</option>
               <option value="Indore">Indore</option>
             </select>
           </div>
           <div className="input-group">
             <label className='form-label'>State</label>
             <select className='input-field' onChange={handleSelect} name='state'>
               <option value=''>Select state</option>
               <option value='MP'>MP</option>
               <option value='UP'>UP</option>
               <option value='Delhi'>Delhi</option>
             </select>
           </div>
           <div className="input-group">
             <label className='form-label'>Country</label>
             <select className='input-field' onChange={handleSelect} name='country'>
               <option value=''>select country</option>
               <option value='India'>India</option>
               <option value='Japan'>Japan</option>
               <option value='Canada'>Canada</option>
             </select>
           </div>
           <div className="input-group">
             <button type='submit' className='btn btn-primary w-full mb-3'>Register</button>
             <Link to="/login" className='btn btn-secondary w-full'>Login</Link>
           </div>
         </form>
       </div>
)
}
export default Register;