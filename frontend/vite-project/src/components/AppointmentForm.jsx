import { useState } from "react";
import api from "../services/api";

function AppointmentForm({doctor,slot,date}){

 const [patientType,setPatientType] = useState("new");
 const [patientName,setPatientName] = useState("");
 const [mobile,setMobile] = useState("");
 const [selectedPatient,setSelectedPatient] = useState(null);
 const [results,setResults] = useState([]);

 const searchPatient = async(q)=>{

  const res = await api.get(`/patients/search?q=${q}`);
  setResults(res.data);

 };

 const book = async()=>{

  const payload = {
   doctorId: doctor._id,
   date,
   startTime: slot.start,
   endTime: slot.end
  };

  if(selectedPatient){
   payload.patientId = selectedPatient._id;
  }else{
   payload.patientName = patientName;
   payload.patientMobile = mobile;
  }

  await api.post("/appointments", payload);

  alert("Appointment booked");

 };

 return(

  <div>

   <h3>Book Appointment</h3>

   <select onChange={(e)=>setPatientType(e.target.value)}>
    <option value="new">New Patient</option>
    <option value="existing">Existing Patient</option>
   </select>

   {patientType === "new" && (

    <>
     <input
      placeholder="Patient Name"
      onChange={(e)=>setPatientName(e.target.value)}
     />

     <input
      placeholder="Mobile"
      onChange={(e)=>setMobile(e.target.value)}
     />
    </>

   )}

   {patientType === "existing" && (

    <>
     <input
      placeholder="Search patient"
      onChange={(e)=>searchPatient(e.target.value)}
     />

     {results.map(p=>(
      <div
       key={p._id}
       onClick={()=>{
        setSelectedPatient(p);
        setResults([]);
       }}
       style={{
        background:"#222",
        padding:"5px",
        margin:"5px",
        cursor:"pointer"
       }}
      >
       {p.name} - {p.mobile}
      </div>
     ))}

    </>

   )}

   <button onClick={book}>Confirm Booking</button>

  </div>

 )

}

export default AppointmentForm;