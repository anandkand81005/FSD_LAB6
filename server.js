const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

// In-memory student data
let students = [
  { id: 1, name: "Anand", email: "anand@email.com", course: "ECE" },
  { id: 2, name: "Rahul", email: "rahul@email.com", course: "EEE" }
];

// GET all students
app.get('/students', (req, res) => {
  res.status(200).json(students);
});

// GET student by ID
app.get('/students/:id', (req, res) => {
  const student = students.find(s => s.id == req.params.id);
  if (!student) return res.status(404).json({ message: "Student not found" });
  res.json(student);
});

// POST new student
app.post('/students', (req, res) => {
  const newStudent = req.body;
  students.push(newStudent);
  res.status(201).json({ message: "Student added", student: newStudent });
});

// PUT update student
app.put('/students/:id', (req, res) => {
  const index = students.findIndex(s => s.id == req.params.id);
  if (index === -1) return res.status(404).json({ message: "Student not found" });

  students[index] = req.body;
  res.json({ message: "Student updated", student: students[index] });
});

// DELETE student
app.delete('/students/:id', (req, res) => {
  students = students.filter(s => s.id != req.params.id);
  res.status(204).send();
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});