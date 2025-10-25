const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/assignmentController');
const auth = require('../middleware/authMiddleware');
router.post('/', auth, ctrl.create);
router.get('/', auth, ctrl.list);
module.exports = router;
