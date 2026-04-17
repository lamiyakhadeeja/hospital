import { useEffect,useState } from "react";
import api from "../services/api";
import SlotViewer from "./SlotViewer";

function DoctorList({department,date}){

 const [doctors,setDoctors] = useState([]);
 const [selectedDoctor,setSelectedDoctor] = useState(null);

 useEffect(()=>{

  api.get("/doctors")
  .then(res=>setDoctors(res.data));

 },[]);

 const filteredDoctors = doctors.filter(d =>
  department ? d.department === department : true
 );

 return(

  <div>

   <h3>Doctors</h3>

   {filteredDoctors.map(d=>(
    <button
     key={d._id}
     onClick={()=>setSelectedDoctor(d)}
     style={{display:"block",margin:"5px"}}
    >
     {d.name} - {d.department}
    </button>
   ))}

   {selectedDoctor && date && (
    <SlotViewer doctor={selectedDoctor} date={date}/>
   )}

  </div>

 )

}

export default DoctorList;