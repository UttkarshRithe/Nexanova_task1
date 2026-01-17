const trainerService = require('../services/trainerService');

class TrainerController {
    // Get all trainers
    async getAllTrainers(req, res) {
        try {
            const trainers = await trainerService.getAllTrainers();
            res.status(200).json({
                success: true,
                data: trainers,
                count: trainers.length
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    // Get trainer by ID
    async getTrainerById(req, res) {
        try {
            const { id } = req.params;
            
            // Validate ID is a number
            const empId = parseInt(id, 10);
            if (isNaN(empId) || empId <= 0) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid trainer ID. ID must be a positive number.'
                });
            }

            const trainer = await trainerService.getTrainerById(empId);
            
            if (!trainer) {
                return res.status(404).json({
                    success: false,
                    message: `Trainer with empId ${empId} not found`
                });
            }

            res.status(200).json({
                success: true,
                data: trainer
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    // Create new trainer
    async createTrainer(req, res) {
        try {
            const { name, email, phone, experience_years, subjects } = req.body;

            // Validation
            if (!name || !email) {
                return res.status(400).json({
                    success: false,
                    message: 'Name and email are required'
                });
            }

            console.log('📝 Creating trainer with subjects:', JSON.stringify(subjects, null, 2));
            console.log('📝 Subjects type:', typeof subjects, 'Is Array:', Array.isArray(subjects));
            console.log('📝 Subjects length:', subjects ? subjects.length : 0);

            const trainer = await trainerService.createTrainer({
                name,
                email,
                phone,
                experience_years,
                subjects: subjects || []
            });
            
            console.log('✅ Trainer created successfully:', trainer.empId);

            res.status(201).json({
                success: true,
                message: 'Trainer created successfully',
                data: trainer
            });
        } catch (error) {
            const statusCode = error.message.includes('already exists') || error.message.includes('already assigned') ? 409 : 500;
            res.status(statusCode).json({
                success: false,
                message: error.message
            });
        }
    }

    // Delete trainer
    async deleteTrainer(req, res) {
        try {
            const { empId } = req.query;
            
            if (!empId) {
                return res.status(400).json({
                    success: false,
                    message: 'empId is required'
                });
            }

            const deleted = await trainerService.deleteTrainer(empId);
            
            if (!deleted) {
                return res.status(404).json({
                    success: false,
                    message: 'Trainer not found'
                });
            }

            res.status(200).json({
                success: true,
                message: 'Trainer deleted successfully'
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    // Get trainers by subject
    async getTrainersBySubject(req, res) {
        try {
            const { subject } = req.params;
            const trainers = await trainerService.getTrainersBySubject(subject);
            
            res.status(200).json({
                success: true,
                data: trainers,
                count: trainers.length
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
}

module.exports = new TrainerController();

