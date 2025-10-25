-- migrations.sql - schema exactly as requested

Table users {
  user_id int [pk]
  name varchar
  email varchar
  password varchar
  role varchar
}

-- Actual SQL
CREATE TABLE IF NOT EXISTS users (
  user_id SERIAL PRIMARY KEY,
  name VARCHAR(255),
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'student'
);

CREATE TABLE IF NOT EXISTS groups (
  group_id SERIAL PRIMARY KEY,
  name VARCHAR(255),
  owner_id INTEGER
);

CREATE TABLE IF NOT EXISTS assignments (
  assignment_id SERIAL PRIMARY KEY,
  title VARCHAR(255),
  description TEXT,
  due_date DATE,
  onedrive_link VARCHAR(1024)
);

CREATE TABLE IF NOT EXISTS submissions (
  submission_id SERIAL PRIMARY KEY,
  assignment_id INTEGER REFERENCES assignments(assignment_id) ON DELETE CASCADE,
  user_id INTEGER REFERENCES users(user_id) ON DELETE CASCADE,
  group_id INTEGER REFERENCES groups(group_id) ON DELETE CASCADE,
  confirmed BOOLEAN DEFAULT FALSE
);

-- Link owner_id to users (users.user_id < groups.user_id as requested)
ALTER TABLE groups ADD CONSTRAINT IF NOT EXISTS fk_groups_owner FOREIGN KEY (owner_id) REFERENCES users(user_id) ON DELETE SET NULL;
