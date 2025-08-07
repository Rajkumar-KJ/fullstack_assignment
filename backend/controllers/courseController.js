


const { Course, Module, Lesson } = require('../models');



exports.getAllCourses = async (req, res) => {
  try {
    const courses = await Course.findAll({ include: Module });
    res.json(courses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.createCourse = async (req, res) => {
  try {
    console.log('Course creation request body:', req.body); 

    const { title, description, category, imageUrl, videoUrl, referenceLink, instructorId } = req.body;

    if (!title || !description || !category || !instructorId) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const course = await Course.create({
      title,
      description,
      category,
      imageUrl,
      videoUrl,
      referenceLink,
      instructorId
    });

    res.status(201).json(course);
  } catch (err) {
    console.error('Error creating course:', err); 
    res.status(400).json({ message: err.message || 'Failed to create course' });
  }
};



exports.getCourseById = async (req, res) => {
  try {
    const course = await Course.findByPk(req.params.id, {
      include: {
        model: Module,
        include: Lesson,
      },
    });

    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    res.json(course);
    console.log("Requested course ID:", req.params.id);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


