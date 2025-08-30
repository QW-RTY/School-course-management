const express = require('express');
const Student = require('../models/Student');
const router = express.Router();

// Create a student
router.post('/', async (req, res) => {
  const { name, email } = req.body;
  const newStudent = new Student({ name, email });
  try {
    await newStudent.save();
    res.status(201).json(newStudent);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all students
router.get('/', async (req, res) => {
  try {
    const students = await Student.find();
    res.status(200).json(students);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
