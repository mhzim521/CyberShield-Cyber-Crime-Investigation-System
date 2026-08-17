CREATE DATABASE IF NOT EXISTS cybershield CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE cybershield;

CREATE TABLE IF NOT EXISTS users (
 id INT PRIMARY KEY AUTO_INCREMENT,
 name VARCHAR(120) NOT NULL,
 email VARCHAR(180) NOT NULL UNIQUE,
 password VARCHAR(255) NOT NULL,
 phone VARCHAR(30),
 role ENUM('admin','officer','forensic','victim') NOT NULL DEFAULT 'victim',
 badge_no VARCHAR(60),
 department VARCHAR(150),
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS cases (
 id INT PRIMARY KEY AUTO_INCREMENT,
 case_no VARCHAR(40) NOT NULL UNIQUE,
 victim_id INT NOT NULL,
 assigned_officer_id INT NULL,
 assigned_forensic_id INT NULL,
 title VARCHAR(180) NOT NULL,
 crime_type VARCHAR(100) NOT NULL,
 description TEXT NOT NULL,
 incident_date DATE NULL,
 location VARCHAR(255),
 priority ENUM('Low','Medium','High','Critical') DEFAULT 'Medium',
 status ENUM('Submitted','Under Review','Investigation','Forensic Analysis','Suspect Identified','Closed','Rejected') DEFAULT 'Submitted',
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 FOREIGN KEY(victim_id) REFERENCES users(id) ON DELETE CASCADE,
 FOREIGN KEY(assigned_officer_id) REFERENCES users(id) ON DELETE SET NULL,
 FOREIGN KEY(assigned_forensic_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS evidence (
 id INT PRIMARY KEY AUTO_INCREMENT,
 case_id INT NOT NULL,
 uploaded_by INT NOT NULL,
 original_name VARCHAR(255) NOT NULL,
 stored_name VARCHAR(255) NOT NULL,
 mime_type VARCHAR(150),
 file_size BIGINT DEFAULT 0,
 sha256 CHAR(64),
 metadata_json JSON NULL,
 verification_status ENUM('Pending','Verified','Rejected') DEFAULT 'Pending',
 analysis_notes TEXT,
 uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY(case_id) REFERENCES cases(id) ON DELETE CASCADE,
 FOREIGN KEY(uploaded_by) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS suspects (
 id INT PRIMARY KEY AUTO_INCREMENT,
 case_id INT NOT NULL,
 full_name VARCHAR(150),
 alias_name VARCHAR(150),
 email VARCHAR(180),
 phone VARCHAR(50),
 social_handle VARCHAR(180),
 risk_level ENUM('Low','Medium','High','Critical') DEFAULT 'Medium',
 profile_notes TEXT,
 created_by INT NOT NULL,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY(case_id) REFERENCES cases(id) ON DELETE CASCADE,
 FOREIGN KEY(created_by) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS investigation_updates (
 id INT PRIMARY KEY AUTO_INCREMENT,
 case_id INT NOT NULL,
 officer_id INT NOT NULL,
 update_title VARCHAR(180) NOT NULL,
 update_text TEXT NOT NULL,
 status VARCHAR(80),
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY(case_id) REFERENCES cases(id) ON DELETE CASCADE,
 FOREIGN KEY(officer_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS audit_logs (
 id INT PRIMARY KEY AUTO_INCREMENT,
 user_id INT NULL,
 action VARCHAR(180) NOT NULL,
 entity_type VARCHAR(80),
 entity_id INT NULL,
 details TEXT,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;
