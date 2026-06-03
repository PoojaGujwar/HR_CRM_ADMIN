import { useState } from 'react';
import React  from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login: React.FC = () => {
  const navigate = useNavigate();
 const [formData, setFormData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false)

   const getData = (e:React.ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target;
      console.log(name, value);
      setFormData((prev) => ({ ...prev, [name]: value }));
      setMessage("")
    };
    const handleLogin = async(e:React.FormEvent) => {
      setLoading(true)
      e.preventDefault();
      if (formData.email === "" || formData.password === "") {
        setMessage("Please enter all fields");
      }
      try {
        const res = await axios.post("http://localhost:4001/login", formData);
        console.log(res)
        if (res.status) {
          if(res.data.userInfo.role === 'admin'){
            localStorage.setItem("token",res.data.token)
            localStorage.setItem("user",JSON.stringify(res.data.userInfo))
            setTimeout(()=>{
              setLoading(false)
              navigate(`/employees`)
            },3000)
          }
            else {
  localStorage.setItem("token", res.data.token);
  localStorage.setItem("user", JSON.stringify(res.data.userInfo));
  navigate("/empCandidate");
}
    
          }
        }
      
       catch (error) {
        // if(error instanceof Error ){
        //   console.log(error)
        // }
        if (axios.isAxiosError(error)) {
           setMessage(error.response?.data?.message)
         }
    //      if (err.response) {
    //   // server responded with error status
    //   setMessage(err.response.data.message);
  
    // } else if (err.request) {
    //   // request made but no response
    //   setMessage("Server not responding");
  
    // } else {
    //   setMessage("Something went wrong");
    // }
      }
    };


  return (
    <div>
      <h2 className="text-center mb-6">Sign in to your account</h2>
      {message && <span style={{display:"flex",justifyContent:"center",marginBottom:"10px",color:"red"}}>{message}</span>}
      <form onSubmit={handleLogin}>
        <div className="input-group">

          <label>Email Address</label>
          <input type="email" required className="input-field" name="email" value={formData.email} placeholder="admin@hrcrm.com"  onChange={getData} />
        </div>
        <div className="input-group">
          <label>Password</label>
          <input type="password" required className="input-field" name='password' value={formData.password} placeholder="••••••••"  onChange={getData} />
        </div>
        <div className="flex justify-between items-center mb-6">
          <div style={{ fontSize: '0.875rem' }}>
            <input type="checkbox" id="remember" style={{ marginRight: '0.5rem' }} />
             
            <label htmlFor="remember" style={{ color: 'var(--text-muted)' }}>Remember me</label>
          </div>
          <a href="#" onClick={(e) => { e.preventDefault(); navigate('/forgot-password'); }} style={{ fontSize: '0.875rem' }}>
            Forgot password?
            </a>
         
        </div>
        <button type="submit" className="btn btn-primary w-full">{loading?"Loading...":"Sign In"}</button>
        
      </form>
    </div>
  );
};

export default Login;
