const express = require("express");
const router = express.Router();

const { searchPatients } = require("../controllers/patientController");

router.get("/search", searchPatients);

module.exports = router;