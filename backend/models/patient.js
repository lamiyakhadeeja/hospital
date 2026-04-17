const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema({

 name: String,

 mobile: {
  type: String,
  required: true
 },

 patientId: {
  type: String,
  unique: true
 },

 createdAt:{
  type: Date,
  default: Date.now
 }

});

module.exports = mongoose.model("Patient", patientSchema);