CREATE TABLE IF NOT EXISTS profile(
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    role TEXT NOT NULL,
    SUMMARY TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    linkedin_url TEXT,
    github_url TEXT,
    status TEXT DEFAULT 'open_to_work'
);

CREATE TABLE IF NOT EXISTS education (
    id serial PRIMARY KEY,
    institution TEXT NOT NULL,
    location TEXT NOT NULL,
    qualification TEXT NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS experience (
    id serial PRIMARY KEY,
    company TEXT NOT NULL,
    location TEXT NOT NULL,
    role TEXT NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    description TEXT NOT NULL,
    sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS project (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL, 
    tagline TEXT,
    tech_stack TEXT[] NOT NULL,
    bullets TEXT[] NOT NULL,
    repo_url TEXT,
    live_url TEXT,
    status TEXT DEFAULT 'active',
    sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS skill (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    proficiency INT NOT NULL,
    sort_order INT DEFAULT 0
);


-- Seed: profile
INSERT INTO profile (name, role, summary, email, phone, linkedin_url, github_url, status)
VALUES (
  'Emmanuel Adeogun',
  'Final-Year Computer Science Student',
  'Final-year Computer Science student with hands-on, end-to-end backend development experience: designing relational schemas in PostgreSQL, building RESTful APIs with Python and FastAPI (JWT authentication, SQLAlchemy ORM), and deploying containerized applications to AWS.',
  'emmanuel.adeog@gmail.com',
  '089 944 4471',
  'https://www.linkedin.com/in/emmanuel-adeogun-938b01213/',
  'https://github.com/444manny',
  'open_to_work'
) ON CONFLICT DO NOTHING;

-- Seed: education
INSERT INTO education (institution, location, qualification, start_date, end_date, sort_order)
VALUES (
  'Technological University Dublin',
  'Dublin',
  'BSc in Computer Science',
  05/06/2022,
  05/06/2026,
  1
) ON CONFLICT DO NOTHING;

-- Seed: experience
INSERT INTO experience (title, company, location, start_date, end_date, bullets, sort_order)
VALUES
(
  'Supervisor',
  'Marquette',
  'Dublin Airport',
  'August 2022',
  'Present',
  ARRAY[
    'Lead a team in a fast-paced, safety-critical environment, coordinating staff schedules and passenger flow to maintain smooth operations during peak-demand periods.',
    'Administer an enterprise POS system (MICROS) to process high-volume transactions, maintaining data accuracy and system uptime across shifts.',
    'Diagnose and resolve POS and payment system faults in real time, minimizing downtime and ensuring continuity of service.'
  ],
  1
),
(
  'Customer Service Delivery',
  'DAA',
  'Dublin Airport',
  'June 2024',
  'September 2024',
  ARRAY[
    'Queried live operational and flight-information systems to retrieve and relay time-sensitive data accurately across multiple teams, ensuring data consistency under strict time pressure.',
    'Operated enterprise-grade software platforms to monitor and verify real-time operational data, maintaining accuracy in a high-volume, high-pressure environment.',
    'Diagnosed and resolved recurring operational issues by identifying root causes, improving turnaround time and reducing disruption to service.',
    'Communicated technical and operational information clearly between ground staff, supervisors, and airline teams, translating system data into actionable decisions.'
  ],
  2
) ON CONFLICT DO NOTHING;

-- Seed: projects
INSERT INTO projects (name, slug, tagline, tech_stack, bullets, repo_url, status, sort_order)
VALUES
(
  'Ibinge.cc',
  'ibinge-cc',
  'Full-stack web application with a production-grade backend',
  ARRAY['Python', 'FastAPI', 'PostgreSQL', 'Docker', 'AWS'],
  ARRAY[
    'Developed an interactive web application with an extensive Python backend, integrating a third-party API and hosting the full stack on AWS.',
    'Built a RESTful API in Python/FastAPI with JWT-based authentication, Pydantic request validation, and a layered architecture separating routing, business logic, and data access via the SQLAlchemy ORM.',
    'Containerized the application with Docker and provisioned a managed PostgreSQL instance on AWS RDS for production deployment.'
  ],
  'https://github.com/444manny',
  'active',
  1
),
(
  'Bowling Analytics System',
  'bowling-analytics',
  'Final Year Project — sensor fusion + computer vision',
  ARRAY['Python', 'Computer Vision', 'MEMS', 'Raspberry Pi'],
  ARRAY[
    'Developing a smart bowling analytics system that combines MEMS sensors and computer vision to analyse bowling performance.',
    'Integrating accelerometer and gyroscope data to measure ball rotation, release angle, speed, and other performance metrics.'
  ],
  'https://github.com/444manny',
  'in_progress',
  2
) ON CONFLICT DO NOTHING;

-- Seed: skills
INSERT INTO skills (category, items, sort_order)
VALUES
('Languages', ARRAY['Python', 'SQL', 'JavaScript'], 1),
('Frameworks & Libraries', ARRAY['FastAPI', 'SQLAlchemy', 'Pydantic', 'Express.js', 'React'], 2),
('Databases', ARRAY['PostgreSQL'], 3),
('Tools & Platforms', ARRAY['Docker', 'AWS (RDS, EC2)', 'Git', 'JWT Authentication'], 4),
('Concepts', ARRAY['RESTful API design', 'Relational database design', 'Containerization', 'Computer vision fundamentals'], 5)
ON CONFLICT DO NOTHING;