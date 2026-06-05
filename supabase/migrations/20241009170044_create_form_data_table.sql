CREATE TABLE form_data (
    id VARCHAR PRIMARY KEY,
    form_id VARCHAR NOT NULL,
    email VARCHAR,
    name VARCHAR,
    phone BIGINT,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp,
    FOREIGN KEY (form_id) REFERENCES form_configurations (id) ON DELETE CASCADE
);

CREATE TRIGGER update_form_data_timestamp BEFORE
UPDATE ON form_data FOR EACH ROW
EXECUTE FUNCTION update_timestamp ();