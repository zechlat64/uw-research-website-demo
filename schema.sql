CREATE TABLE IF NOT EXISTS adult_passage (
  date        DATE    NOT NULL,
  project     TEXT,
  species     TEXT    NOT NULL,
  count       INTEGER,
  is_10yr_avg BOOLEAN DEFAULT FALSE
);
