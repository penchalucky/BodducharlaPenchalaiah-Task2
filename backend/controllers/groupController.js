const Group = require('../models/Group');
exports.create = async (req,res) => {
  const {name} = req.body;
  const g = await Group.create(name, req.user && req.user.user_id ? req.user.user_id : null);
  res.json({group:g});
};
exports.get = async (req,res) => {
  const id = req.params.id;
  const g = await Group.findById(id);
  if(!g) return res.status(404).json({error:'Not found'});
  res.json({group:g});
};
