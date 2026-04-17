import { useEffect, useState } from "react";
import api from "../services/api";

function DoctorAppointments(){

 const [appointments,setAppointments] = useState([]);

 useEffect(()=>{

  api.get("/appointments/doctor")
     .then(res => setAppointments(res.data));

 },[]);

 return(

  <div
   style={{
    display:"flex",
    justifyContent:"center",
    marginTop:"30px"
   }}
  >

   <div
    style={{
     width:"500px",
     textAlign:"center"
    }}
   >

    <h2 style={{marginBottom:"20px"}}>
     My Appointments
    </h2>

{appointments.length === 0 && (
 <p>No appointments</p>
)}

{appointments.map(a => (

 <div
  key={a._id}
  style={{
   display:"flex",
   justifyContent:"space-between",
   alignItems:"center",
   padding:"12px 16px",
   marginBottom:"10px",
   background:"#334155",
   borderRadius:"8px",
   boxShadow:"0 3px 10px rgba(0,0,0,0.4)"
  }}
 >

  <span style={{fontWeight:"bold"}}>
   {a.patientName}
  </span>

  <span
   style={{
    background:"#22c55e",
    padding:"6px 12px",
    borderRadius:"6px"
   }}
  >
   {a.startTime}
  </span>

 </div>

))}

   </div>

  </div>

 )

}

export default DoctorAppointments;
