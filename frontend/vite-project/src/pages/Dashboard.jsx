import { useState } from "react";
import DoctorList from "../components/DoctorList";
import DoctorAppointments from "../components/DoctorAppointments";

function Dashboard(){

 const role = localStorage.getItem("role");

 const [department,setDepartment] = useState("");
 const [date,setDate] = useState("");

 return(

  <div
   style={{
    minHeight:"100vh",
    background:"#0f172a",
    color:"#fff",
    padding:"40px",
    fontFamily:"Arial"
   }}
  >

   <h1
    style={{
     fontSize:"32px",
     marginBottom:"30px"
    }}
   >
    Hospital Dashboard
   </h1>

   {/* Doctor view */}
   {role === "doctor" && (

    <div
     style={{
      background:"#1e293b",
      padding:"25px",
      borderRadius:"10px",
      boxShadow:"0 5px 20px rgba(0,0,0,0.4)"
     }}
    >
      <DoctorAppointments/>
    </div>

   )}

   {/* Receptionist & Admin Filters */}
   {(role === "receptionist" || role === "superadmin") && (

    <div
     style={{
      display:"flex",
      gap:"20px",
      alignItems:"center",
      marginBottom:"30px",
      background:"#1e293b",
      padding:"20px",
      borderRadius:"10px",
      boxShadow:"0 5px 20px rgba(0,0,0,0.4)"
     }}
    >

     <div>

      <label style={{marginRight:"8px"}}>Department:</label>

      <select
       value={department}
       onChange={(e)=>setDepartment(e.target.value)}
       style={{
        padding:"8px",
        borderRadius:"5px",
        border:"none",
        background:"#334155",
        color:"#fff"
       }}
      >

       <option value="">All</option>
       <option value="Cardiology">Cardiology</option>
       <option value="Dermatology">Dermatology</option>

      </select>

     </div>

     <div>

      <label style={{marginRight:"8px"}}>Date:</label>

      <input
       type="date"
       value={date}
       onChange={(e)=>setDate(e.target.value)}
       style={{
        padding:"8px",
        borderRadius:"5px",
        border:"none",
        background:"#334155",
        color:"#fff"
       }}
      />

     </div>

    </div>

   )}

   {/* Doctor list */}
   {(role === "receptionist" || role === "superadmin") && (

    <div
     style={{
      background:"#1e293b",
      padding:"25px",
      borderRadius:"10px",
      boxShadow:"0 5px 20px rgba(0,0,0,0.4)"
     }}
    >
      <DoctorList department={department} date={date}/>
    </div>

   )}

  </div>

 )

}

export default Dashboard;
