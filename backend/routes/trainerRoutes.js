const express = require('express');
const router = express.Router();
const trainerController = require('../controllers/trainerController');

// GET /trainer - Get all trainers
router.get('/', trainerController.getAllTrainers.bind(trainerController));

// GET /trainer/:subject/topic - Get trainers by subject (must come before /:id)
router.get('/:subject/topic', trainerController.getTrainersBySubject.bind(trainerController));

// GET /trainer/:id - Get trainer by ID
router.get('/:id', trainerController.getTrainerById.bind(trainerController));

// POST /trainer - Create new trainer
router.post('/', trainerController.createTrainer.bind(trainerController));

// DELETE /trainer?empId=xxx - Delete trainer
router.delete('/', trainerController.deleteTrainer.bind(trainerController));

module.exports = router;

