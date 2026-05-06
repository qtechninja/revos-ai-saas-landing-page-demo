module.exports = function seed(db) {
  const { cnt } = db.prepare('SELECT COUNT(*) as cnt FROM demo_metrics').get();
  if (cnt > 0) return;

  const insert = db.prepare(
    'INSERT INTO demo_metrics (label, value, suffix) VALUES (?, ?, ?)'
  );

  db.transaction(() => {
    insert.run('Teams Using RevOS', 12400, '+');
    insert.run('Uptime SLA', 99.9, '%');
    insert.run('Integrations Available', 150, '+');
  })();
};
