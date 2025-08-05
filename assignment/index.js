const express = require('express');
const app = express();

app.use(express.json());

// In-memory array to store patient data
let patients = [
  {
    id: 1,
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    phoneNumber: '1234567890'
  },
  {
    id: 2,
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane@example.com',
    phoneNumber: '9876543210'
  }
];

// GET all patients
app.get('/patients', (req, res) => {
  res.json(patients);
});

// GET a patient by ID
app.get('/patients/:id', (req, res) => {
  const patient = patients.find(p => p.id === parseInt(req.params.id));

  if (!patient) {
    return res.status(404).json({ error: 'Patient not found' });
  }

  res.status(200).json(patient);
});

// POST - Add a new patient
app.post('/patients', (req, res) => {
  const { firstName, lastName, email, phoneNumber } = req.body;

  if (!firstName || !lastName || !email || !phoneNumber) {
    return res.status(400).json({ error: 'All patient fields are required' });
  }

  const newPatient = {
    id: Date.now(),
    firstName,
    lastName,
    email,
    phoneNumber
  };

  patients.push(newPatient);
  res.status(201).json(newPatient);
});

// PUT - Update patient by ID
app.put('/patients/:id', (req, res) => {
  const patient = patients.find(p => p.id === parseInt(req.params.id));

  if (!patient) {
    return res.status(404).json({ error: 'Patient not found' });
  }

  const { firstName, lastName, email, phoneNumber } = req.body;

  if (firstName && !firstName.trim() ||
      lastName && !lastName.trim() ||
      email && !email.trim() ||
      phoneNumber && !phoneNumber.trim()) {
    return res.status(400).json({ error: 'Fields cannot be empty' });
  }

  // Only update if the field is provided
  patient.firstName = firstName || patient.firstName;
  patient.lastName = lastName || patient.lastName;
  patient.email = email || patient.email;
  patient.phoneNumber = phoneNumber || patient.phoneNumber;

  res.status(200).json(patient);
});

// DELETE - Remove patient by ID
app.delete('/patients/:id', (req, res) => {
  const patientIndex = patients.findIndex(p => p.id === parseInt(req.params.id));

  if (patientIndex === -1) {
    return res.status(404).json({ error: 'Patient not found' });
  }

  patients = patients.filter(p => p.id !== parseInt(req.params.id));

  res.status(200).json({ message: 'Patient deleted' });
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Patient Management API running at http://localhost:${PORT}`);
});



