const db = require('../config/database');

class TrainerService {
    // Get all trainers
    async getAllTrainers() {
        try {
            const [rows] = await db.execute(
                'SELECT * FROM trainers ORDER BY created_at DESC'
            );
            return rows;
        } catch (error) {
            throw new Error(`Error fetching trainers: ${error.message}`);
        }
    }

    // Get trainer by ID
    async getTrainerById(empId) {
        try {
            const [rows] = await db.execute(
                'SELECT * FROM trainers WHERE empId = ?',
                [empId]
            );
            if (rows.length === 0) {
                return null;
            }
            return rows[0];
        } catch (error) {
            throw new Error(`Error fetching trainer: ${error.message}`);
        }
    }

    // Create new trainer
    async createTrainer(trainerData) {
        const connection = await db.getConnection();
        try {
            await connection.beginTransaction();

            const { name, email, phone, experience_years, subjects } = trainerData;
            console.log('🔧 Service: Creating trainer with subjects:', JSON.stringify(subjects, null, 2));
            
            // Insert trainer
            const [result] = await connection.execute(
                'INSERT INTO trainers (name, email, phone, experience_years) VALUES (?, ?, ?, ?)',
                [name, email, phone || null, experience_years || 0]
            );
            
            const empId = result.insertId;

            // Assign subjects if provided
            if (subjects && Array.isArray(subjects) && subjects.length > 0) {
                console.log(`📋 Processing ${subjects.length} subject(s) for trainer ${empId}`);
                for (const subject of subjects) {
                    console.log(`🔍 Processing subject:`, JSON.stringify(subject));
                    const subjectId = parseInt(subject.subjectId, 10);
                    console.log(`🔢 Parsed subjectId: ${subjectId} (original: ${subject.subjectId})`);
                    
                    if (subjectId && !isNaN(subjectId) && subjectId > 0) {
                        try {
                            const [insertResult] = await connection.execute(
                                'INSERT INTO trainer_subject_mapping (empId, subjectId, topics) VALUES (?, ?, ?)',
                                [empId, subjectId, subject.topics || null]
                            );
                            console.log(`✅ Successfully assigned subject ${subjectId} to trainer ${empId}. Insert ID: ${insertResult.insertId}`);
                        } catch (mappingError) {
                            // If duplicate entry, skip it (trainer already assigned to this subject)
                            if (mappingError.code === 'ER_DUP_ENTRY') {
                                console.log(`⚠️ Trainer ${empId} already assigned to subject ${subjectId}`);
                            } else {
                                console.error(`❌ Error assigning subject ${subjectId} to trainer ${empId}:`, mappingError);
                                throw mappingError;
                            }
                        }
                    } else {
                        console.log(`⚠️ Invalid subjectId: ${subject.subjectId} (parsed as: ${subjectId})`);
                    }
                }
            } else {
                console.log(`ℹ️ No subjects provided for trainer ${empId}`);
            }

            await connection.commit();
            console.log(`✅ Transaction committed successfully for trainer ${empId}`);
            
            // Verify the mappings were created (using pool after transaction)
            if (subjects && Array.isArray(subjects) && subjects.length > 0) {
                try {
                    const [verifyRows] = await db.execute(
                        'SELECT * FROM trainer_subject_mapping WHERE empId = ?',
                        [empId]
                    );
                    console.log(`🔍 Verification: Found ${verifyRows.length} subject mapping(s) for trainer ${empId}`);
                    if (verifyRows.length > 0) {
                        console.log('📋 Mappings:', JSON.stringify(verifyRows, null, 2));
                    } else {
                        console.warn(`⚠️ WARNING: No mappings found for trainer ${empId} after commit!`);
                    }
                } catch (verifyError) {
                    console.error('❌ Error verifying mappings:', verifyError);
                }
            }
            
            connection.release();
            return { empId, ...trainerData };
        } catch (error) {
            await connection.rollback();
            connection.release();
            console.error(`❌ Error creating trainer:`, error);
            if (error.code === 'ER_DUP_ENTRY') {
                throw new Error('Email already exists');
            }
            throw new Error(`Error creating trainer: ${error.message}`);
        }
    }

    // Assign subject to trainer
    async assignSubjectToTrainer(empId, subjectId, topics = null) {
        try {
            await db.execute(
                'INSERT INTO trainer_subject_mapping (empId, subjectId, topics) VALUES (?, ?, ?)',
                [empId, subjectId, topics]
            );
            return true;
        } catch (error) {
            if (error.code === 'ER_DUP_ENTRY') {
                throw new Error('Trainer is already assigned to this subject');
            }
            throw new Error(`Error assigning subject: ${error.message}`);
        }
    }

    // Delete trainer
    async deleteTrainer(empId) {
        try {
            const [result] = await db.execute(
                'DELETE FROM trainers WHERE empId = ?',
                [empId]
            );
            if (result.affectedRows === 0) {
                return false;
            }
            return true;
        } catch (error) {
            throw new Error(`Error deleting trainer: ${error.message}`);
        }
    }

    // Get trainers by subject
    async getTrainersBySubject(subjectName) {
        try {
            const [rows] = await db.execute(
                `SELECT DISTINCT t.*, tsm.topics 
                 FROM trainers t
                 INNER JOIN trainer_subject_mapping tsm ON t.empId = tsm.empId
                 INNER JOIN subjects s ON tsm.subjectId = s.subjectId
                 WHERE s.subjectName = ?`,
                [subjectName]
            );
            return rows;
        } catch (error) {
            throw new Error(`Error fetching trainers by subject: ${error.message}`);
        }
    }
}

module.exports = new TrainerService();

