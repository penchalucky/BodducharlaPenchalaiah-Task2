const db = require('../config/db');
module.exports = {
  async create(name, owner_id=null){
    const r = await db.query('INSERT INTO groups(name, owner_id) VALUES($1,$2) RETURNING *',[name, owner_id]);
    return r.rows[0];
  },
  async findById(id){
    const r = await db.query('SELECT * FROM groups WHERE group_id=$1',[id]);
    return r.rows[0];
  }
};
