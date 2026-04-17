const AuditLog = require("../models/AuditLog");

const logAction = async (user,action,entity)=>{

 try{

  await AuditLog.create({
   userId:user?.id,
   role:user?.role,
   action,
   entity
  });

 }
 catch(err){
  console.log("Audit log error",err);
 }

};

module.exports = logAction;