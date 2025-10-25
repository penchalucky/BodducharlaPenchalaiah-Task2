const db = require('../config/db');

module.exports = {
  async create(name, email, password, role='student') {
    const q = 'INSERT INTO users(name,email,password,role) VALUES($1,$2,$3,$4) RETURNING *';
    const r = await db.query(q, [name, email, password, role]);
    return r.rows[0];
  },

  async findByEmail(email) {
    const r = await db.query('SELECT * FROM users WHERE email=$1', [email]);
    return r.rows[0];
  },

  async findById(id) {
    const r = await db.query('SELECT * FROM users WHERE user_id=$1', [id]);
    return r.rows[0];
  }
};
