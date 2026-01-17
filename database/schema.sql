-- Create Database
CREATE DATABASE IF NOT EXISTS nexanova_institute;
USE nexanova_institute;

-- Trainers Table
CREATE TABLE IF NOT EXISTS trainers (
    empId INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(20),
    experience_years INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Subjects Table
CREATE TABLE IF NOT EXISTS subjects (
    subjectId INT AUTO_INCREMENT PRIMARY KEY,
    subjectName VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_subject_name (subjectName)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Trainer Subject Mapping (Many-to-Many)
CREATE TABLE IF NOT EXISTS trainer_subject_mapping (
    mappingId INT AUTO_INCREMENT PRIMARY KEY,
    empId INT NOT NULL,
    subjectId INT NOT NULL,
    topics TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (empId) REFERENCES trainers(empId) ON DELETE CASCADE,
    FOREIGN KEY (subjectId) REFERENCES subjects(subjectId) ON DELETE CASCADE,
    UNIQUE KEY unique_trainer_subject (empId, subjectId),
    INDEX idx_empId (empId),
    INDEX idx_subjectId (subjectId)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Sample Data for Trainers
INSERT INTO trainers (name, email, phone, experience_years) VALUES
('John Smith', 'john.smith@example.com', '+1-555-0101', 5),
('Sarah Johnson', 'sarah.johnson@example.com', '+1-555-0102', 8),
('Michael Brown', 'michael.brown@example.com', '+1-555-0103', 3),
('Emily Davis', 'emily.davis@example.com', '+1-555-0104', 6),
('David Wilson', 'david.wilson@example.com', '+1-555-0105', 10);

-- Sample Data for Subjects
INSERT INTO subjects (subjectName, description) VALUES
('Mathematics', 'Advanced mathematics including algebra, calculus, and statistics'),
('Physics', 'Classical and modern physics concepts'),
('Chemistry', 'Organic and inorganic chemistry'),
('Computer Science', 'Programming, algorithms, and software engineering'),
('English Literature', 'Classic and modern English literature');

-- Sample Data for Trainer-Subject Mapping
INSERT INTO trainer_subject_mapping (empId, subjectId, topics) VALUES
(1, 1, 'Algebra, Calculus, Linear Algebra'),
(1, 4, 'JavaScript, Node.js, Angular'),
(2, 2, 'Mechanics, Thermodynamics, Electromagnetism'),
(2, 3, 'Organic Chemistry, Biochemistry'),
(3, 4, 'Python, Data Structures, Algorithms'),
(3, 1, 'Statistics, Probability'),
(4, 5, 'Shakespeare, Modern Poetry, Novel Analysis'),
(4, 3, 'Inorganic Chemistry, Physical Chemistry'),
(5, 1, 'Advanced Calculus, Differential Equations'),
(5, 2, 'Quantum Mechanics, Relativity');

