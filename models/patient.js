// ================= Task 1: Connection, seed patient & startup order =================
const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const patientSchema = new Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  // ================= Task 4: Patient instance method & populate =================
  savedDoctors: [
    {
      doctorId: {
        type: Schema.Types.ObjectId,
        ref: 'Doctor',
        required: true
      }
    }
  ]
});

// ================= Task 4: Patient instance method & populate =================
// Regular function (NOT arrow function) so 'this' refers to the patient document
patientSchema.methods.saveDoctor = function (doctor) {
  const existingIndex = this.savedDoctors.findIndex(item => {
    return item.doctorId.toString() === doctor._id.toString();
  });

  if (existingIndex === -1) {
    this.savedDoctors.push({ doctorId: doctor._id });
  }

  return this.save();
};

module.exports = mongoose.model('Patient', patientSchema);