const { Module, Lesson } = require('../models');

exports.createModule = async (req, res) => {
  try {
    const module = await Module.create(req.body);
    res.status(201).json(module);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getModulesByCourse = async (req, res) => {
  try {
    const modules = await Module.findAll({
      where: { courseId: req.params.courseId },
      include: Lesson,
    });
    res.json(modules);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
