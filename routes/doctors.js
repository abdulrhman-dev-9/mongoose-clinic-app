// ================= Task 2: Doctor schema, model, create & read =================
const express = require('express');
const doctorsController = require('../controllers/doctors');

const router = express.Router();

router.get('/', doctorsController.getDoctors);
router.get('/:id', doctorsController.getDoctor);
router.post('/', doctorsController.createDoctor);

// ================= Task 3: Update, delete & explicit error handling =================
router.put('/:id', doctorsController.updateDoctor);
router.delete('/:id', doctorsController.deleteDoctor);

module.exports = router;