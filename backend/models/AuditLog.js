const mongoose = require("mongoose");

const auditLogSchema = new mongoose.Schema({

 userId:{
  type:mongoose.Schema.Types.ObjectId,
  ref:"User"
 },

 role:{
  type:String
 },

 action:{
  type:String
 },

 entity:{
  type:String
 },

 timestamp:{
  type:Date,
  default:Date.now
 }

});

module.exports = mongoose.model("AuditLog",auditLogSchema);