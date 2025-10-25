const db = require('../config/db');
module.exports = {
  async create(title,description,due_date,onedrive_link){
    const r = await db.query('INSERT INTO assignments(title,description,due_date,onedrive_link) VALUES($1,$2,$3,$4) RETURNING *',[title,description,due_date,onedrive_link]);
    return r.rows[0];
  },
  async all(){
    const r = await db.query('SELECT * FROM assignments ORDER BY due_date DESC');
    return r.rows;
  }
};
