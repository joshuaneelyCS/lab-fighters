-- the leaderboard (server/src/accounts.js, /account/top): the best players first, found without reading every account
CREATE INDEX accounts_top ON accounts (rp DESC, wins DESC) WHERE matches > 0 AND rp > 0;
