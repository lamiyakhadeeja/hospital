const Patient = require("../models/patient");

exports.searchPatients = async (req,res)=>{

 try{

  const { q } = req.query;

  const patients = await Patient.find({
   $or:[
    { name: { $regex: q, $options: "i" } },
    { mobile: q },
    { patientId: q }
   ]
  });

  res.json(patients);

 }catch(err){
  res.status(500).json({message:"Server error"});
 }

};