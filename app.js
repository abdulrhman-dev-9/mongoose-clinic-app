// ================= Task 1: Connection, seed patient & startup order =================
const express = require('express');
const mongoose = require('mongoose');

const Patient = require('./models/patient');
// Ensure Doctor model is registered before populate is called
require('./models/doctor');

const doctorRoutes = require('./routes/doctors');
const patientRoutes = require('./routes/patients');
const appointmentRoutes = require('./routes/appointments');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use((req, res, next) => {
  Patient.findOne()
    .then(patient => {
      req.patient = patient;
      next();
    })
    .catch(err => {
      console.error('Error fetching patient:', err);
      next(err);
    });
});

app.use('/doctors', doctorRoutes);
app.use('/patients', patientRoutes);
app.use('/appointments', appointmentRoutes);

mongoose
  .connect('mongodb://localhost:27017/clinic-mongoose')
  .then(() => {
    console.log('Connected!');
    return Patient.findOne();
  })
  .then(patient => {
    if (!patient) {
      const defaultPatient = new Patient({
        name: 'Abdulrhman Elsaeed',
        email: 'abdulrhman@example.com',
        savedDoctors: []
      });
      return defaultPatient.save();
    }
    return patient;
  })
  .then(() => {
    app.listen(3000, () => {
      console.log('Server running on port 3000');
    });
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
  });
