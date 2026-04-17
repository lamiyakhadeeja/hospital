const express = require("express");
const router = express.Router();

const {getDoctors,createDoctor} = require("../controllers/doctorController");
const { deleteDoctor } = require("../controllers/doctorController");

const auth = require("../middleware/authMiddleware");
const permit = require("../middleware/roleMiddleware");

router.delete(
 "/:id",
 auth,
 permit("superadmin"),
 deleteDoctor
);
router.get(
 "/",
 auth,
 permit("superadmin","receptionist"),
 getDoctors
);
router.post("/", auth, permit("superadmin"), createDoctor);
router.get(
 "/me",
 auth,
 permit("doctor"),
 async (req,res)=>{

  const doctor = await Doctor.findOne({
   userId: req.user.id
  });

  res.json(doctor);

 });
module.exports = router;