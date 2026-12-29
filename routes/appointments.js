// ================= Task 5: Appointment snapshot with _doc =================
const express = require('express');
const appointmentsController = require('../controllers/appointments');

const router = express.Router();

router.post('/', appointmentsController.createAppointment);

module.exports = router;
