const Appointment = require("../models/Appointment");
const Patient = require("../models/patient");
const Doctor = require("../models/Doctor");
const logAction = require("../utils/logger");

exports.createAppointment = async (req,res)=>{

 try{

  const {
   doctorId,
   patientName,
   patientMobile,
   patientId,
   date,
   startTime,
   endTime
  } = req.body;

  let patient;

  // existing patient
  if(patientId){
   patient = await Patient.findById(patientId);
  }

  // create new patient if not existing
  if(!patient){

   patient = await Patient.create({
    name: patientName,
    mobile: patientMobile,
    patientId: "PAT" + Date.now()
   });

  }

  // const exists = await Appointment.findOne({
  //  doctorId,
  //  date,
  //  startTime
  // });

  // if(exists){
  //  return res.status(400).json({message:"Slot already booked"});
  // }

  const appointment = await Appointment.create({
   doctorId,
   patientId: patient._id,
   date,
   startTime,
   endTime
  });

  res.json(appointment);

 }catch(err){
  res.status(500).json({message:"Server error"});
 }

};


exports.getAppointments = async (req,res)=>{
 try{

  const appointments = await Appointment.find()
   .populate("doctorId")
   .populate("patientId");

  res.json(appointments);

 }
 catch(err){
  res.status(500).json({message:"Server Error"});
 }
};


exports.updateAppointment = async (req,res)=>{

 try{

   const appointment = await Appointment.findByIdAndUpdate(
     req.params.id,
     req.body,
     {new:true}
   );

   res.json(appointment);

 }
 catch(err){

   res.status(500).json({message:"Server Error"});

 }

};


exports.deleteAppointment = async (req,res)=>{

 try{

   await Appointment.findByIdAndDelete(req.params.id);

   await logAction(req.user,"delete","appointment");

   res.json({message:"Appointment deleted"});

 }
 catch(err){

   res.status(500).json({message:"Server Error"});

 }

};


exports.markArrived = async (req,res)=>{

 try{

   const appointment = await Appointment.findByIdAndUpdate(
     req.params.id,
     {status:"arrived"},
     {new:true}
   );

   await logAction(req.user,"arrive","appointment");

   res.json(appointment);

 }
 catch(err){
   res.status(500).json({message:"Server Error"});
 }

};


exports.getDoctorAppointments = async (req,res)=>{

 try{

  const appointments = await Appointment.find({
   doctorId: req.user.id
  }).populate("patientId");

  const formatted = appointments.map(a => ({
   _id: a._id,
   startTime: a.startTime,
   endTime: a.endTime,
   patientName: a.patientId ? a.patientId.name : "Unknown",
   patientMobile: a.patientId ? a.patientId.mobile : ""
  }));

  res.json(formatted);

 }catch(err){
  res.status(500).json({message:"Server error"});
 }

};