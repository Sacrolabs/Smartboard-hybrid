CREATE TABLE boards (
    id VARCHAR PRIMARY KEY,
    title VARCHAR,
    link VARCHAR,
    active BOOLEAN DEFAULT false,
    mapped BOOLEAN DEFAULT false,
    user_id VARCHAR DEFAULT NULL,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp,
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
);

-- Attach the trigger to the `boards` table so that `updated_at` is updated on each row change
CREATE TRIGGER update_boards_timestamp BEFORE
UPDATE ON boards FOR EACH ROW
EXECUTE FUNCTION update_timestamp ();