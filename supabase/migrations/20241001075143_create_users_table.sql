CREATE TABLE users (
    id VARCHAR PRIMARY KEY,
    name text,
    email text UNIQUE NOT NULL,
    phone_num text,
    password text NOT NULL,
    role VARCHAR,
    auth_id uuid,
    provider text,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp
);

-- Create a trigger to automatically update the `updated_at` column
CREATE OR REPLACE FUNCTION update_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Attach the trigger to the `users` table so that `updated_at` is updated on each row change
CREATE TRIGGER update_users_timestamp BEFORE
UPDATE ON users FOR EACH ROW
EXECUTE FUNCTION update_timestamp ();