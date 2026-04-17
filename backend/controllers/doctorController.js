const Doctor = require("../models/Doctor");

exports.getDoctors = async (req,res)=>{
 try{
   const doctors = await Doctor.find();
   res.json(doctors);
 }
 catch(err){
   res.status(500).json({message:"Server Error"});
 }
};

exports.createDoctor = async (req,res)=>{
 try{
   const doctor = new Doctor(req.body);
   await doctor.save();
   res.status(201).json(doctor);
 }
 catch(err){
   res.status(500).json({message:"Error creating doctor"});
 }
};

exports.deleteDoctor = async (req, res) => {

 try {

  const { id } = req.params;

  await Doctor.findByIdAndDelete(id);

  res.json({ message: "Doctor deleted successfully" });

 } catch (err) {

  res.status(500).json({ message: "Server Error" });

 }

};