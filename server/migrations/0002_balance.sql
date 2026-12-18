-- The balance of the game (server/src/balance.js, js/balance.js): what is out, what is being tried, and everything that was out before.
-- A configuration is kept as what differs from the numbers built into the game (LFBalance.pack: {"spear.hp": 60, ...}).
CREATE TABLE balance_versions (          -- everything ever published; the newest row is what players get
  v       INTEGER PRIMARY KEY AUTOINCREMENT,
  t       INTEGER NOT NULL,
  name    TEXT NOT NULL,
  note    TEXT NOT NULL DEFAULT '',
  hash    TEXT NOT NULL,
  pack    TEXT NOT NULL,
  changes TEXT NOT NULL DEFAULT '[]',    -- what it changed from the one before: [[path, from, to], ...]
  back    INTEGER                        -- it is an older version put back: which
);
CREATE TABLE balance_presets (
  id      TEXT PRIMARY KEY,
  name    TEXT NOT NULL,
  t       INTEGER NOT NULL,
  hash    TEXT NOT NULL,
  pack    TEXT NOT NULL
);
CREATE TABLE balance_test (              -- the one testing configuration (one row): never sent to players
  id      INTEGER PRIMARY KEY CHECK (id = 1),
  rev     INTEGER NOT NULL,              -- goes up by one with every save; a save must name the one it built on
  t       INTEGER NOT NULL,
  name    TEXT NOT NULL,
  hash    TEXT NOT NULL,
  pack    TEXT NOT NULL,
  code    TEXT NOT NULL                  -- lets one phone try it in practice and the Sandbox (reading only)
);
CREATE TABLE balance_sessions (          -- signed in to the Balance Lab: only a hash of each key
  hash    TEXT PRIMARY KEY,
  created INTEGER NOT NULL,
  until   INTEGER NOT NULL
);
