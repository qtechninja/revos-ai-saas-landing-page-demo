function exists(db, email) {
  return !!db.prepare('SELECT id FROM waitlist_entries WHERE email = ?').get(email);
}

function create(db, email) {
  const { lastInsertRowid } = db
    .prepare('INSERT INTO waitlist_entries (email) VALUES (?)')
    .run(email);
  return db
    .prepare('SELECT * FROM waitlist_entries WHERE id = ?')
    .get(lastInsertRowid);
}

function getAll(db) {
  return db
    .prepare('SELECT * FROM waitlist_entries ORDER BY created_at DESC')
    .all();
}

module.exports = { exists, create, getAll };
