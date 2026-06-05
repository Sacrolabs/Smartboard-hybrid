ALTER TABLE boards DROP COLUMN has_form;
ALTER TABLE boards ADD COLUMN can_create_form BOOLEAN DEFAULT false;

