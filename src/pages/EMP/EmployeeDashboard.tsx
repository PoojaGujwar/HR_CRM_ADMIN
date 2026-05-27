import axios from 'axios'
import React, { act, useEffect, useState } from 'react'

const EmployeeDashboard:React.FC = () => {

  const [client, setClient] = useState()
  useEffect(()=>{
    (async()=>{
       const c = await axios.get("http://localhost:4001/jobDes")
       const emplyee= localStorage.getItem("user")
       if(emplyee){
        let e = JSON.parse(emplyee)
        console.log(e.id)
       }
      
    })()
    
  },[])
  return (
    <div>
      <h3>Employee Dashboard</h3>
    </div>
  )
}

export default EmployeeDashboard




