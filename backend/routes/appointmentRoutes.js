const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const permit = require("../middleware/roleMiddleware");

const {
  createAppointment,
  getAppointments,
  updateAppointment,
  deleteAppointment,
  markArrived,
  getDoctorAppointments
} = require("../controllers/appointmentController");

router.post("/", auth, permit("receptionist","superadmin"), createAppointment);

router.get("/", auth, permit("doctor","superadmin","receptionist"), getAppointments);

router.put("/:id", auth, permit("receptionist","superadmin"), updateAppointment);

router.delete("/:id", auth, permit("superadmin"), deleteAppointment);

router.post("/:id/arrive", auth, permit("receptionist","superadmin"), markArrived);
router.get(
 "/doctor",
 auth,
 permit("doctor"),
 getDoctorAppointments
);
module.exports = router;