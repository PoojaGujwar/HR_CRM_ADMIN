import React, { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom';


const Dashboard:React.FC = () => {
    const [formData, setFormData] = useState({email:"",password:""})
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    const getData =(e:React.ChangeEvent<HTMLInputElement>)=>{
const {name, value} = e.currentTarget
setFormData((prev)=>({...prev,[name]:value}))
    }
    const handleSubmit = (e:React.FormEvent)=>{
e.preventDefault()
        navigate("employeeDash")
    }
  return (
    <div className='' style={{margin:50}}>
        <h2 className="text-center mb-6">Sign in to your account</h2>
      <Outlet/>
    </div>
  )
}
export default Dashboard;
