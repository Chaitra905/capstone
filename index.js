const express = require('express');
const app = express();
const port = 3000;

// Middleware to parse JSON
app.use(express.json());

// In-memory data storage
let patients = [
    { id: 1, name: "John Doe", age: 30, disease: "Flu" },
    { id: 2, name: "Jane Smith", age: 25, disease: "Cold" }
];

// GET all patients
app.get('/patients', (req, res) => {
    res.json(patients);
});

// GET a single patient by ID
app.get('/patients/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const patient = patients.find(p => p.id === id);
    if (patient) {
        res.json(patient);
    } else {
        res.status(404).json({ error: "Patient not found" });
    }
});

// POST a new patient
app.post('/patients', (req, res) => {
    const newPatient = {
        id: patients.length + 1,
        ...req.body
    };
    patients.push(newPatient);
    res.status(201).json(newPatient);
});

// PUT (update) patient by ID
app.put('/patients/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = patients.findIndex(p => p.id === id);
    if (index !== -1) {
        patients[index] = { id, ...req.body };
        res.json(patients[index]);
    } else {
        res.status(404).json({ error: "Patient not found" });
    }
});

// DELETE patient by ID
app.delete('/patients/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = patients.findIndex(p => p.id === id);
    if (index !== -1) {
        const deleted = patients.splice(index, 1);
        res.json({ message: "Patient deleted", deleted });
    } else {
        res.status(404).json({ error: "Patient not found" });
    }
});

// Start server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
