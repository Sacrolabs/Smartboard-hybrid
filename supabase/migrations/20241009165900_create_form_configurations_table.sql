CREATE TABLE form_configurations (
    id VARCHAR PRIMARY KEY,
    board_id VARCHAR NOT NULL,
    form BOOLEAN DEFAULT false,
    title TEXT NULL,
    name BOOLEAN DEFAULT FALSE,
    email BOOLEAN DEFAULT FALSE,
    Phone BOOLEAN DEFAULT FALSE,
    name_label VARCHAR(255),
    email_label VARCHAR(255),
    phone_label VARCHAR(255),
    redirect_url VARCHAR(255) DEFAULT NULL,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp,
    CONSTRAINT fk_board FOREIGN KEY (board_id) REFERENCES boards (id) ON DELETE CASCADE
);

CREATE TRIGGER update_form_configurations_timestamp BEFORE
UPDATE ON form_configurations FOR EACH ROW
EXECUTE FUNCTION update_timestamp ();