const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({

 doctorId:{
  type:mongoose.Schema.Types.ObjectId,
  ref:"Doctor"
 },

 patientId:{
  type:mongoose.Schema.Types.ObjectId,
  ref:"Patient"
 },

 date:String,
 startTime:String,
 endTime:String,

 status:{
  type:String,
  default:"booked"
 }

});

module.exports = mongoose.model("Appointment",appointmentSchema);