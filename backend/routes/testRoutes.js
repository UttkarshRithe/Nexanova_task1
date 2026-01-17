const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Test endpoint to check trainer-subject mappings
router.get('/check-mappings', async (req, res) => {
    try {
        const [mappings] = await db.execute(
            'SELECT * FROM trainer_subject_mapping ORDER BY mappingId DESC LIMIT 10'
        );
        
        const [trainers] = await db.execute(
            'SELECT * FROM trainers ORDER BY empId DESC LIMIT 5'
        );
        
        const [subjects] = await db.execute(
            'SELECT * FROM subjects'
        );
        
        res.status(200).json({
            success: true,
            data: {
                recentMappings: mappings,
                recentTrainers: trainers,
                allSubjects: subjects,
                mappingCount: mappings.length
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Test endpoint to check specific subject
router.get('/check-subject/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const subjectId = parseInt(id, 10);
        
        const [subject] = await db.execute(
            'SELECT * FROM subjects WHERE subjectId = ?',
            [subjectId]
        );
        
        const [mappings] = await db.execute(
            'SELECT * FROM trainer_subject_mapping WHERE subjectId = ?',
            [subjectId]
        );
        
        const [trainers] = await db.execute(
            `SELECT t.*, tsm.topics 
             FROM trainers t
             INNER JOIN trainer_subject_mapping tsm ON t.empId = tsm.empId
             WHERE tsm.subjectId = ?`,
            [subjectId]
        );
        
        res.status(200).json({
            success: true,
            data: {
                subject: subject[0] || null,
                mappings: mappings,
                trainers: trainers,
                mappingCount: mappings.length,
                trainerCount: trainers.length
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

module.exports = router;

