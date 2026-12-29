// ================= Task 2: Doctor schema, model, create & read =================
const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const doctorSchema = new Schema({
  name: {
    type: String,
    required: true
  },
  specialty: {
    type: String,
    required: true
  },
  fee: {
    type: Number,
    required: true
  },
  patientId: {
    type: Schema.Types.ObjectId,
    ref: 'Patient',
    required: true
  }
});

module.exports = mongoose.model('Doctor', doctorSchema);
