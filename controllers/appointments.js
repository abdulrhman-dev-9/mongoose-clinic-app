// ================= Task 5: Appointment snapshot with _doc =================
const Appointment = require('../models/appointment');

exports.createAppointment = (req, res, next) => {
  req.patient
    .populate('savedDoctors.doctorId')
    .then(patient => {
      if (!patient.savedDoctors || patient.savedDoctors.length === 0) {
        return res.status(400).json({ message: 'No saved doctors to book an appointment.' });
      }

      const doctors = patient.savedDoctors.map(item => {
        return { doctorSnapshot: { ...item.doctorId._doc } };
      });

      const appointment = new Appointment({
        doctors,
        patient: {
          name: patient.name,
          patientId: patient._id
        }
      });

      return appointment.save();
    })
    .then(savedAppointment => {
      if (!savedAppointment) return;
      req.patient.savedDoctors = [];
      return req.patient.save().then(() => savedAppointment);
    })
    .then(savedAppointment => {
      if (savedAppointment) {
        res.status(201).json(savedAppointment);
      }
    })
    .catch(err => {
      res.status(500).json({ message: 'Could not create appointment.', error: err.message });
    });
};
