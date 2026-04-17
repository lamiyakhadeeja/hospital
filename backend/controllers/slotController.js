const Doctor = require("../models/Doctor");
const Appointment = require("../models/Appointment");
const moment = require("moment");

exports.getSlots = async (req, res) => {

 try {

  const { doctorId, date } = req.query;

  const doctor = await Doctor.findById(doctorId);

  const start = moment(doctor.workingHoursStart,"HH:mm");
  const end = moment(doctor.workingHoursEnd,"HH:mm");

  const breakStart = doctor.breakStart
   ? moment(doctor.breakStart,"HH:mm")
   : null;

  const breakEnd = doctor.breakEnd
   ? moment(doctor.breakEnd,"HH:mm")
   : null;

  const slots = [];
  let current = start.clone();

  while(current.isBefore(end)){

   const next = current.clone().add(doctor.slotDuration,"minutes");

   // Skip break time
   if(
    breakStart &&
    current.isSameOrAfter(breakStart) &&
    current.isBefore(breakEnd)
   ){
    current = breakEnd.clone();
    continue;
   }

   slots.push({
    start: current.format("HH:mm"),
    end: next.format("HH:mm")
   });

   current = next;
  }

  const appointments = await Appointment.find({
   doctorId,
   date
  });

  const slotsWithStatus = slots.map(slot=>{

   const booked = appointments.find(
    a => a.startTime === slot.start
   );

   return {
    ...slot,
    status: booked ? "booked" : "available"
   };

  });

  res.json(slotsWithStatus);

 } catch(err){
  res.status(500).json({message:"Server error"});
 }

};