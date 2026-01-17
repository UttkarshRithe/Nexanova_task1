const express = require('express');
const router = express.Router();
const subjectController = require('../controllers/subjectController');

// GET /subject - Get all subjects
router.get('/', subjectController.getAllSubjects.bind(subjectController));

// GET /subject/:id - Get subject by ID with trainers
router.get('/:id', subjectController.getSubjectById.bind(subjectController));

// POST /subject - Create new subject
router.post('/', subjectController.createSubject.bind(subjectController));

module.exports = router;

