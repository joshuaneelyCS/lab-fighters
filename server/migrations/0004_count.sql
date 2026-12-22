-- Who comes back (server/src/count.js, js/net/count.js): one row for each phone the game is played on, and one for each day it was
-- opened. No names, no network or place, nothing about what was done beyond these numbers. npm run numbers reads them.
CREATE TABLE count_phones (
  id      TEXT PRIMARY KEY,             -- a random id the phone made for this and nothing else
  first   INTEGER NOT NULL,             -- the first day it was opened (days since 1970, by the phone's own calendar)
  app     TEXT NOT NULL,                -- 'ios' | 'android' | 'web'
  old     INTEGER NOT NULL DEFAULT 0,   -- not a new player: played before counting began, or brought a game along from another phone
  friend  INTEGER NOT NULL DEFAULT 0,   -- somebody the owner knows (npm run numbers -- --friend <id>): counted apart
  trained INTEGER,                      -- the day training was finished
  account TEXT                          -- the player's account, once there is one: deleting that deletes these too
);
CREATE INDEX count_phones_account ON count_phones (account);
CREATE TABLE count_days (
  id      TEXT NOT NULL,
  day     INTEGER NOT NULL,
  people  INTEGER NOT NULL DEFAULT 0,   -- ranked matches finished that day against people,
  bots    INTEGER NOT NULL DEFAULT 0,   -- and against bots
  PRIMARY KEY (id, day)
) WITHOUT ROWID;
CREATE INDEX count_days_day ON count_days (day);
