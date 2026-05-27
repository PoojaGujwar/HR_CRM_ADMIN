import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'


const ResetPassword:React.FC=()=>{
  const navigate = useNavigate()
    const [showPassword, setShowPassword] = useState(false)
    const [password, setPassword] = useState({newPassword:"",confirmPass:""})
    const [error,setError] = useState("")
    const [message, setMessage] = useState("")
    
    const getPassword =(e:React.ChangeEvent<HTMLInputElement>)=>{
        const {name,value} = e.currentTarget
        setPassword((prev)=>({...prev,[name]:value}))
        setError("")
    }
    // URL se token nikalne ke liye (e.g., ?token=abc123xyz)
     const urlParams = new URLSearchParams(window.location.search);
     const token = urlParams.get('token'); 

// Form Submit Function
const handleReset = async (e:React.FormEvent) => {
    e.preventDefault();
    if(password.confirmPass !== password.newPassword){
        setError("Password do not match")
        return;
    }
    
    // Backend API par token aur naya password bhejein
    const response = await axios.post("http://localhost:4001/reset-password", {
            token: token, // URL se nikala hua token
            newPassword: password.newPassword 
        })
        console.log(response)
        
        if(response.status === 200){
          setTimeout(()=>{
            setMessage(response.data.message)
          },2000)
          navigate("/login")
        }
        console.log(response)
    };

  return (
    <div>
      <h3>Reset Password</h3>
       <div className="card">
          <h3 className="mb-4">Change Password</h3>
          <form onSubmit={handleReset}>
            <div className="input-group">
              <label>New Password</label>
              <input type={showPassword?"text":"password"} className="input-field" name="newPassword" onChange={getPassword}   />
                <button type="button" onClick={() => setShowPassword(!showPassword)}>
                 {showPassword ? "Hide" : "Show"}
                </button>

            </div>
            <div className="input-group">
              <label>Confirm Password</label>
              <input type={showPassword?"text":"password"} className="input-field" name="confirmPass" onChange={getPassword} />
               <button type="button" onClick={() => setShowPassword(!showPassword)}>
                 {showPassword ? "Hide" : "Show"}
                </button>
            </div>
            <button type="submit" className="btn btn-primary mt-4">
              Change Password
            </button>
          </form>
        </div>
      
    </div>
  )
}



export default ResetPassword

