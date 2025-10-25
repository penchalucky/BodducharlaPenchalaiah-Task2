const Submission = require('../models/Submission');
exports.confirm = async (req,res) => {
  const {assignment_id, group_id, confirmed} = req.body;
  const s = await Submission.confirm(assignment_id, req.user.user_id, group_id, confirmed===true);
  res.json({submission:s});
};
