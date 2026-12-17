-- Players' accounts (server/src/accounts.js). One row is one player: how to find them, a few numbers to read at a glance, and
-- their whole saved game (doc, as js/net/account.js packs it). No names but the one they play under, no e-mail, no address.
CREATE TABLE accounts (
  id      TEXT PRIMARY KEY,
  created INTEGER NOT NULL,
  seen    INTEGER NOT NULL,            -- the last time one of their phones asked for anything (to the day)
  apple   TEXT UNIQUE,                 -- Sign in with Apple: a hash of Apple's id for them, never the id itself
  rev     INTEGER NOT NULL DEFAULT 0,  -- goes up by one with every save kept; a phone must name the one it built on
  sum     TEXT NOT NULL DEFAULT '',    -- the phone's own fingerprint of that save
  t       INTEGER NOT NULL DEFAULT 0,  -- when it was kept
  doc     TEXT,                        -- the save (JSON); none until the first one comes
  name    TEXT NOT NULL DEFAULT '', level INTEGER NOT NULL DEFAULT 1, rp INTEGER NOT NULL DEFAULT 0, xp INTEGER NOT NULL DEFAULT 0,
  coins   INTEGER NOT NULL DEFAULT 0, bucks INTEGER NOT NULL DEFAULT 0, matches INTEGER NOT NULL DEFAULT 0, wins INTEGER NOT NULL DEFAULT 0
);
-- the phones signed in to an account, each with a key of its own (only its hash is here)
CREATE TABLE sessions (
  hash    TEXT PRIMARY KEY,
  account TEXT NOT NULL,
  created INTEGER NOT NULL,
  seen    INTEGER NOT NULL
);
CREATE INDEX sessions_account ON sessions (account);
-- codes for moving to another phone: used once, good for a few minutes
CREATE TABLE codes (
  hash    TEXT PRIMARY KEY,
  account TEXT NOT NULL,
  until   INTEGER NOT NULL
);
CREATE INDEX codes_account ON codes (account);
-- older copies of a save: one a day, and any that a player chose to replace
CREATE TABLE history (
  id      INTEGER PRIMARY KEY AUTOINCREMENT,
  account TEXT NOT NULL,
  rev     INTEGER NOT NULL,
  t       INTEGER NOT NULL,
  why     TEXT NOT NULL,               -- 'day' | 'replaced' | 'other' (the one a phone held that wasn't chosen)
  doc     TEXT NOT NULL
);
CREATE INDEX history_account ON history (account, id);
