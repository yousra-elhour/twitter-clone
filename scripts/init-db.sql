-- Initialize Twitter Clone Database
-- This script is run when PostgreSQL container starts for the first time

-- Create the database user if it doesn't exist
-- (PostgreSQL in Docker automatically creates the user and database from env vars)

-- Set proper timezone
SET timezone = 'UTC';

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "citext";

-- Create indexes that Prisma migrations might not create automatically
-- These will be created by Prisma migrations, but just in case:

-- Notification: Database initialization complete
SELECT 'Database initialized successfully' as status;
