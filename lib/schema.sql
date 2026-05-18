-- Site Builder Database Schema
-- Run this against your MySQL database

SET NAMES utf8mb4;
SET time_zone = '+00:00';

-- =====================
-- USERS
-- =====================
CREATE TABLE IF NOT EXISTS sb_users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  avatar VARCHAR(500) DEFAULT NULL,
  role ENUM('admin','user') DEFAULT 'user',
  email_verified TINYINT(1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================
-- PROJECTS
-- =====================
CREATE TABLE IF NOT EXISTS sb_projects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  name VARCHAR(255) NOT NULL,
  description TEXT DEFAULT NULL,
  domain VARCHAR(255) DEFAULT NULL,
  favicon VARCHAR(500) DEFAULT NULL,
  status ENUM('active','archived') DEFAULT 'active',
  theme JSON NOT NULL DEFAULT ('{}'),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES sb_users(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================
-- PAGES
-- =====================
CREATE TABLE IF NOT EXISTS sb_pages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  project_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL,
  status ENUM('draft','published') DEFAULT 'draft',
  content LONGTEXT NOT NULL DEFAULT ('{}'),
  seo JSON NOT NULL DEFAULT ('{}'),
  is_home TINYINT(1) DEFAULT 0,
  sort_order INT DEFAULT 0,
  published_at TIMESTAMP NULL DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (project_id) REFERENCES sb_projects(id) ON DELETE CASCADE,
  UNIQUE KEY uniq_project_slug (project_id, slug),
  INDEX idx_project_id (project_id),
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================
-- PAGE VERSIONS
-- =====================
CREATE TABLE IF NOT EXISTS sb_page_versions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  page_id INT NOT NULL,
  content LONGTEXT NOT NULL,
  version_number INT NOT NULL,
  label VARCHAR(255) DEFAULT NULL,
  created_by INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (page_id) REFERENCES sb_pages(id) ON DELETE CASCADE,
  FOREIGN KEY (created_by) REFERENCES sb_users(id) ON DELETE CASCADE,
  INDEX idx_page_id (page_id),
  INDEX idx_version (page_id, version_number)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================
-- ASSETS / MEDIA
-- =====================
CREATE TABLE IF NOT EXISTS sb_assets (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  project_id INT DEFAULT NULL,
  filename VARCHAR(500) NOT NULL,
  original_name VARCHAR(500) NOT NULL,
  mime_type VARCHAR(100) NOT NULL,
  size INT NOT NULL,
  url VARCHAR(1000) NOT NULL,
  alt VARCHAR(500) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES sb_users(id) ON DELETE CASCADE,
  FOREIGN KEY (project_id) REFERENCES sb_projects(id) ON DELETE SET NULL,
  INDEX idx_user_id (user_id),
  INDEX idx_project_id (project_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================
-- TEMPLATES
-- =====================
CREATE TABLE IF NOT EXISTS sb_templates (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT DEFAULT NULL,
  thumbnail VARCHAR(500) DEFAULT NULL,
  category VARCHAR(100) DEFAULT 'general',
  content LONGTEXT NOT NULL,
  is_public TINYINT(1) DEFAULT 1,
  created_by INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (created_by) REFERENCES sb_users(id) ON DELETE CASCADE,
  INDEX idx_category (category),
  INDEX idx_public (is_public)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================
-- SEED: Default Templates
-- =====================
INSERT IGNORE INTO sb_users (email, password, name, role) VALUES
('admin@sitebuilder.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj0EXKF5dpm2', 'Admin User', 'admin');
-- Default password: password123
