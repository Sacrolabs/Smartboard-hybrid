ALTER TABLE boards ADD COLUMN sr_num BIGINT;
CREATE SEQUENCE boards_serialnumber_seq;
UPDATE boards
SET sr_num = nextval('boards_serialnumber_seq')
WHERE sr_num IS NULL;
SELECT setval('boards_serialnumber_seq', COALESCE(MAX(sr_num), 1)) FROM boards;
ALTER TABLE boards ALTER COLUMN sr_num SET DEFAULT nextval('boards_serialnumber_seq');
