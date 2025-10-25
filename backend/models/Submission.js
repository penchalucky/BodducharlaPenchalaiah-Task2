const db = require('../config/db');
module.exports = {
  async confirm(assignment_id, user_id, group_id, confirmed){
    const existing = await db.query('SELECT * FROM submissions WHERE assignment_id=$1 AND group_id=$2',[assignment_id,group_id]);
    if(existing.rows.length===0){
      const r = await db.query('INSERT INTO submissions(assignment_id,user_id,group_id,confirmed) VALUES($1,$2,$3,$4) RETURNING *',[assignment_id,user_id,group_id,confirmed]);
      return r.rows[0];
    }else{
      const r = await db.query('UPDATE submissions SET user_id=$1,confirmed=$2 WHERE submission_id=$3 RETURNING *',[user_id,confirmed, existing.rows[0].submission_id]);
      return r.rows[0];
    }
  }
};
