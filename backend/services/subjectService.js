const db = require('../config/database');

class SubjectService {
    // Get all subjects
    async getAllSubjects() {
        try {
            const [rows] = await db.execute(
                'SELECT * FROM subjects ORDER BY subjectName ASC'
            );
            return rows;
        } catch (error) {
            throw new Error(`Error fetching subjects: ${error.message}`);
        }
    }

    // Get subject by ID with trainers
    async getSubjectById(subjectId) {
        try {
            // Get subject details
            const [subjectRows] = await db.execute(
                'SELECT * FROM subjects WHERE subjectId = ?',
                [subjectId]
            );
            
            if (subjectRows.length === 0) {
                return null;
            }

            const subject = subjectRows[0];

            // Get all trainers teaching this subject
            const [trainerRows] = await db.execute(
                `SELECT t.*, tsm.topics 
                 FROM trainers t
                 INNER JOIN trainer_subject_mapping tsm ON t.empId = tsm.empId
                 WHERE tsm.subjectId = ?`,
                [subjectId]
            );

            console.log(`📚 Subject ${subjectId} has ${trainerRows.length} trainer(s) assigned`);

            return {
                ...subject,
                trainers: trainerRows
            };
        } catch (error) {
            throw new Error(`Error fetching subject: ${error.message}`);
        }
    }

    // Create new subject
    async createSubject(subjectData) {
        try {
            const { subjectName, description } = subjectData;
            const [result] = await db.execute(
                'INSERT INTO subjects (subjectName, description) VALUES (?, ?)',
                [subjectName, description || null]
            );
            return { subjectId: result.insertId, ...subjectData };
        } catch (error) {
            if (error.code === 'ER_DUP_ENTRY') {
                throw new Error('Subject name already exists');
            }
            throw new Error(`Error creating subject: ${error.message}`);
        }
    }
}

module.exports = new SubjectService();

