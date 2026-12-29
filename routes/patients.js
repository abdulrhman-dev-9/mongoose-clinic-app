// ================= Task 4: Patient instance method & populate =================
const express = require('express');
const patientsController = require('../controllers/patients');

const router = express.Router();

router.post('/saved-doctors', patientsController.saveDoctor);
router.get('/saved-doctors', patientsController.getSavedDoctors);

module.exports = router;
