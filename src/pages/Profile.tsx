import axios from "axios";
import React, { useEffect, useState } from "react";

type Passwords ={
  currentPass:string,newPassword:string,confirmPass:string
}

const Profile: React.FC = () => {
  const [adminInfo, setAdminInfo] = useState({
    city: "",
    country: "India",
    email: "",
    id: 1,
    name: "",
    role: "",
    state: "",
  });
   const [showPassword, setShowPassword] = useState(false);
  const [pass, setPass] = useState<Passwords>({currentPass:"",newPassword:"",confirmPass:""})
  const [errors,setErrors] = useState("")
  const token = localStorage.getItem("token");
  // const user = userData?JSON.parse(userData):null

  useEffect(() => {
    (async () => {
      const res = await axios.get("http://localhost:4001/profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log(res.data);
      setAdminInfo(res.data);
    })();
  }, []);

  const getInput = (e:React.ChangeEvent<HTMLInputElement>) => {
    const {name,value} = e.currentTarget
    setAdminInfo((prev)=>({...prev,[name]:value}))
  };
  const handleSubmit =async(e:React.FormEvent)=>{
    e.preventDefault()
    try {
      const res = await axios.put(`http://localhost:4001/profile/${adminInfo.id}`,adminInfo,{
        headers: {
          Authorization: `Bearer ${token}`,
    }})
      console.log(res.status)
      if(res.status === 200){
        console.log(res.data)
      }
    } catch (error) {
      console.log(error)
    }
  }
  const getPassword =(e:React.ChangeEvent<HTMLInputElement>)=>{
    const {name,value} = e.currentTarget;
    setPass((prev)=>({...prev,[name]:value}))
    setErrors("")

  }
  const handlePassword =async(e:React.FormEvent)=>{
    e.preventDefault();
    if(pass.confirmPass === pass.newPassword){
      const strongRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
      if(!strongRegex.test(pass.newPassword)){
        setErrors("Password must be at least 8 characters long, include one uppercase letter, and one special character.")
        return 
      }else{
        if(pass.currentPass ===""){
          setErrors("Current Password is empty")
          return 
        }else{
          try {
            const res = await axios.patch(`http://localhost:4001/profile/${adminInfo.id}`,pass,{
            headers:{
              Authorization:`Bearer ${token}`
            }
          })
          if(res.status === 200){
            console.log(res)
             setPass({currentPass:"",newPassword:"",confirmPass:""})
            alert(`${res.data.message}`)
           
          }

          } catch (error) {
            console.log(error)
            setErrors("Internal serval problem");
          }
          
        }
      }
    }else{
    setErrors("Password do not match.")
    }
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>My Profile</h2>
          <p>Manage your account settings and password</p>
        </div>
      </div>

      <div className="grid gap-4" style={{ gridTemplateColumns: "1fr 1fr" }}>
        <div className="card">
          <h3 className="mb-4">Profile Information</h3>
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label>Full Name</label>
              <input
                type="text"
                className="input-field"
                value={adminInfo.name}
                name="name"
                onChange={getInput}
              />
            </div>
            <div className="input-group">
              <label>Email Address</label>
              <input
                type="email"
                className="input-field"
                value={adminInfo.email}
                name="email"
                onChange={getInput}
              />
            </div>
            <button type="submit" className="btn btn-primary mt-4">
              Update Profile
            </button>
          </form>
        </div>

        <div className="card">
          <h3 className="mb-4">Change Password</h3>
          <form onSubmit={handlePassword}>
            <div className="input-group">
              <label>Current Password</label>
  
              <input type="password" className="input-field" name="currentPass" onChange={getPassword} value={pass.currentPass ||""}/>
            </div>
            <div className="input-group">
              <label>New Password</label>
              <input type={showPassword?"text":"password"} className="input-field" name="newPassword" onChange={getPassword} value={pass.newPassword}  />
                <button type="button" onClick={() => setShowPassword(!showPassword)}>
                 {showPassword ? "Hide" : "Show"}
                </button>

            </div>
            <div className="input-group">
              <label>Confirm Password</label>
              <input type={showPassword?"text":"password"} className="input-field" name="confirmPass" onChange={getPassword} value={pass.confirmPass} />
               <button type="button" onClick={() => setShowPassword(!showPassword)}>
                 {showPassword ? "Hide" : "Show"}
                </button>
              {errors && <span style={{color:"red"}}>{errors}</span>}
            </div>
            <button type="submit" className="btn btn-primary mt-4">
              Change Password
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
