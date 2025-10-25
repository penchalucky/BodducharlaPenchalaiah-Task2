const Assignment = require('../models/Assignment');
exports.create = async (req,res) => {
  if(req.user.role!=='admin') return res.status(403).json({error:'Forbidden'});
  const {title,description,due_date,onedrive_link} = req.body;
  const a = await Assignment.create(title,description,due_date,onedrive_link);
  res.json({assignment:a});
};
exports.list = async (req,res) => {
  const rows = await Assignment.all();
  res.json({assignments:rows});
};
