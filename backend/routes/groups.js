const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/groupController');
const auth = require('../middleware/authMiddleware');
router.post('/', auth, ctrl.create);
router.get('/:id', auth, ctrl.get);
module.exports = router;
