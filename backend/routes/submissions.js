const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/submissionController');
const auth = require('../middleware/authMiddleware');
router.post('/confirm', auth, ctrl.confirm);
module.exports = router;
