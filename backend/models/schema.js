module.exports = function initSchema(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS demo_metrics (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      label TEXT NOT NULL,
      value REAL NOT NULL,
      suffix TEXT NOT NULL DEFAULT ''
    );

    CREATE TABLE IF NOT EXISTS waitlist_entries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);
};
