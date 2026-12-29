// ================= Task 3: Update, delete & explicit error handling =================
const Doctor = require('../models/doctor');

const handleError = (err, res) => {
  if (err.name === 'ValidationError') {
    return res.status(400).json({ message: err.message });
  }
  if (err.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid doctor ID format.' });
  }
  return res.status(500).json({ message: 'Internal server error.', error: err.message });
};

// ================= Task 2: Doctor schema, model, create & read =================
exports.getDoctors = (req, res, next) => {
  Doctor.find()
    .then(doctors => {
      res.status(200).json(doctors);
    })
    .catch(err => handleError(err, res));
};

exports.getDoctor = (req, res, next) => {
  const doctorId = req.params.id;
  Doctor.findById(doctorId)
    .then(doctor => {
      if (!doctor) {
        return res.status(404).json({ message: 'Doctor not found.' });
      }
      res.status(200).json(doctor);
    })
    .catch(err => handleError(err, res));
};

exports.createDoctor = (req, res, next) => {
  const { name, specialty, fee } = req.body;
  const doctor = new Doctor({
    name,
    specialty,
    fee,
    patientId: req.patient._id
  });

  doctor
    .save()
    .then(savedDoctor => {
      res.status(201).json(savedDoctor);
    })
    .catch(err => handleError(err, res));
};

// ================= Task 3: Update, delete & explicit error handling =================
exports.updateDoctor = (req, res, next) => {
  const doctorId = req.params.id;
  const { name, specialty, fee } = req.body;

  Doctor.findById(doctorId)
    .then(doctor => {
      if (!doctor) {
        return res.status(404).json({ message: 'Doctor not found.' });
      }
      if (name !== undefined) doctor.name = name;
      if (specialty !== undefined) doctor.specialty = specialty;
      if (fee !== undefined) doctor.fee = fee;
      return doctor.save();
    })
    .then(updatedDoctor => {
      if (updatedDoctor) {
        res.status(200).json(updatedDoctor);
      }
    })
    .catch(err => handleError(err, res));
};

exports.deleteDoctor = (req, res, next) => {
  const doctorId = req.params.id;

  Doctor.findByIdAndDelete(doctorId)
    .then(deletedDoctor => {
      if (!deletedDoctor) {
        return res.status(404).json({ message: 'Doctor not found.' });
      }
      res.status(200).json({ message: 'Doctor deleted successfully.', deletedDoctor });
    })
    .catch(err => handleError(err, res));
};