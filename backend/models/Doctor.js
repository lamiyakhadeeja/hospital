const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  department: {
    type: String,
    required: true
  },
  workingHoursStart: {
    type: String,
    required: true
  },
  workingHoursEnd: {
    type: String,
    required: true
  },
  slotDuration: {
    type: Number,
    default: 15
  },
  breakStart: String,
  breakEnd: String
},{timestamps:true});

module.exports = mongoose.model("Doctor", doctorSchema);