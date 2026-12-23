-- What Founding Testers say about the game (server/src/notes.js, js/core/notes.js): one row for each moment they flagged or question
-- they answered. Goes with their account when that is deleted. npm run notes reads them.
CREATE TABLE notes (
  id      TEXT PRIMARY KEY,             -- made by the phone, so the same note sent twice is one
  account TEXT NOT NULL,
  tester  INTEGER NOT NULL,             -- their number (0: the game's maker)
  t       INTEGER NOT NULL,             -- when, ms
  kind    TEXT NOT NULL,                -- 'flag' | 'ask'
  q       TEXT NOT NULL DEFAULT '',     -- the question's id
  a       TEXT NOT NULL DEFAULT '',     -- the answer they picked
  w       TEXT NOT NULL DEFAULT '',     -- their own words
  d       TEXT NOT NULL                 -- the moment, as JSON
);
CREATE INDEX notes_account ON notes (account);
CREATE INDEX notes_t ON notes (t);
