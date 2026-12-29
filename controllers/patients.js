// ================= Task 4: Patient instance method & populate =================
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

exports.saveDoctor = (req, res, next) => {
  const { doctorId } = req.body;
  if (!doctorId) {
    return res.status(400).json({ message: 'doctorId is required.' });
  }

  Doctor.findById(doctorId)
    .then(doctor => {
      if (!doctor) {
        res.status(404).json({ message: 'Doctor not found.' });
        return null;
      }
      return req.patient.saveDoctor(doctor);
    })
    .then(updatedPatient => {
      if (updatedPatient) {
        res.status(200).json({
          message: 'Doctor saved successfully.',
          savedDoctors: updatedPatient.savedDoctors
        });
      }
    })
    .catch(err => handleError(err, res));
};

exports.getSavedDoctors = (req, res, next) => {
  req.patient
    .populate('savedDoctors.doctorId')
    .then(patient => {
      res.status(200).json(patient.savedDoctors);
    })
    .catch(err => handleError(err, res));
};