const express = require('express');
const Course = require('../models/Course');
const router = express.Router(); // Make sure you're using `router`

// POST /api/courses - Create course
router.post('/', async (req, res) => {
  const { name, description, duration, teacher } = req.body;
  try {
    const newCourse = new Course({ name, description, duration, teacher });
    await newCourse.save();
    res.status(201).json(newCourse);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET /api/courses - List all courses
router.get('/', async (req, res) => {
  try {
    const courses = await Course.find();
    res.status(200).json(courses);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router; // 👈 Don't forget to export the router
