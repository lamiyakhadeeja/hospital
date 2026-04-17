import { useEffect,useState } from "react";
import api from "../services/api";
import AppointmentForm from "./AppointmentForm";

function SlotViewer({doctor}){

 const [slots,setSlots] = useState([]);
 const [selectedSlot,setSelectedSlot] = useState(null);

 const today = new Date().toISOString().split("T")[0];

 useEffect(()=>{

  api.get(`/slots?doctorId=${doctor._id}&date=${today}`)
  .then(res=>setSlots(res.data));

 },[doctor]);

 return(

  <div>

   <h4>Available Slots</h4>

   {slots.map((slot,i)=>(
    <button
     key={i}
     disabled={slot.status === "booked"}
     style={{
      background: slot.status === "booked" ? "red" : "green",
      margin:"5px"
     }}
     onClick={()=>setSelectedSlot(slot)}
    >
     {slot.start} - {slot.end}
    </button>
   ))}

   {selectedSlot && (
    <AppointmentForm
     doctor={doctor}
     slot={selectedSlot}
     date={today}
    />
   )}

  </div>

 )

}

export default SlotViewer;