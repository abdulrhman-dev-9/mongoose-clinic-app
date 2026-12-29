// ================= Task 5: Appointment snapshot with _doc =================
const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const appointmentSchema = new Schema({
  doctors: [
    {
      doctorSnapshot: {
        type: Object,
        required: true
      }
    }
  ],
  patient: {
    name: {
      type: String,
      required: true
    },
    patientId: {
      type: Schema.Types.ObjectId,
      ref: 'Patient',
      required: true
    }
  },
  date: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Appointment', appointmentSchema);
