const subjectService = require('../services/subjectService');

class SubjectController {
    // Get all subjects
    async getAllSubjects(req, res) {
        try {
            const subjects = await subjectService.getAllSubjects();
            res.status(200).json({
                success: true,
                data: subjects,
                count: subjects.length
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    // Get subject by ID with trainers
    async getSubjectById(req, res) {
        try {
            const { id } = req.params;
            const subject = await subjectService.getSubjectById(id);
            
            if (!subject) {
                return res.status(404).json({
                    success: false,
                    message: 'Subject not found'
                });
            }

            res.status(200).json({
                success: true,
                data: subject
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    // Create new subject
    async createSubject(req, res) {
        try {
            const { subjectName, description } = req.body;

            // Validation
            if (!subjectName) {
                return res.status(400).json({
                    success: false,
                    message: 'Subject name is required'
                });
            }

            const subject = await subjectService.createSubject({
                subjectName,
                description
            });

            res.status(201).json({
                success: true,
                message: 'Subject created successfully',
                data: subject
            });
        } catch (error) {
            const statusCode = error.message.includes('already exists') ? 409 : 500;
            res.status(statusCode).json({
                success: false,
                message: error.message
            });
        }
    }
}

module.exports = new SubjectController();

