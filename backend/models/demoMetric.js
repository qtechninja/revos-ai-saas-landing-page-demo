function getAll(db) {
  return db.prepare('SELECT * FROM demo_metrics ORDER BY id').all();
}

module.exports = { getAll };
