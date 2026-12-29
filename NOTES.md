Assignment 11 - Mongoose - Clinic App
I built this project from scratch in a new folder called mongoose-clinic-app, with Express and Mongoose only, no native mongodb driver and no util/database.js.
Run with node app.js on http://localhost:3000
Database: clinic-mongoose on mongodb://localhost:27017
1. Sample saved Doctor document
This is the response from POST /doctors:
{
  "name": "Dr. Omar Khaled",
  "specialty": "Pediatrics",
  "fee": 300,
  "patientId": "6b33c9e0917b5883fade01bc",
  "_id": "6b33f1b511c17c53e17d5472",
  "__v": 0
}
The _id and the __v are generated automatically by Mongoose when the document is saved, I did not set them.
2. ValidationError - missing required field
Request: POST /doctors
{ "name": "Dr. Test", "specialty": "Cardiology" }
Result: 400 Bad Request
{ "message": "Doctor validation failed: fee: Path `fee` is required." }
3. CastError - invalid id
Request: GET /doctors/123
Result: 400 Bad Request
{ "message": "Invalid doctor ID format." }
The response comes back straight away, so the client never hangs waiting. I handle this in one shared handleError function that checks err.name and sends 400 for ValidationError and 400 for CastError.
4. Keys of a saved doctorSnapshot
Request: POST /appointments
Result: 201 Created
{
  "doctors": [
    {
      "doctorSnapshot": {
        "_id": "6b33efaacb75fcf0f046b47c",
        "name": "Dr. Sara Hassan",
        "specialty": "Dermatology",
        "fee": 400,
        "patientId": "6b33c9e0917b5883fade01bc",
        "__v": 0
      },
      "_id": "6b33f3df11c17c53e17d5475"
    }
  ],
  "patient": {
    "name": "Abdulrhman Elsaeed",
    "patientId": "6b33c9e0917b5883fade01bc"
  },
  "_id": "6b33f3df11c17c53e17d5474",
  "date": "2026-12-29T17:54:39.753Z",
  "__v": 0
}
The keys of the doctorSnapshot object are:
_id, name, specialty, fee, patientId, __v
There is no $, no $isNew, and no other internal Mongoose property, because I copied the doctor with { ...item.doctorId._doc }.
Other tests I ran
POST /patients/saved-doctors -> 200, { "message": "Doctor saved successfully.", "savedDoctors": [...] }
GET /patients/saved-doctors -> 200, the populated saved doctors list
Problems I hit and how I fixed them
The server kept crashing with ERR_HTTP_HEADERS_SENT in controllers/patients.js. The 404 branch sent a response and then the code carried on and tried to send another one. I added return null; after the 404 so it stops there.
In createDoctor I had patientId: req.patient, so the whole patient object was coming back inside the doctor. I changed it to patientId: req.patient._id so only the id is stored.