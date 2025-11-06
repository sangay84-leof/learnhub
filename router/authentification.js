const express = require('express');
const router = express.Router();
const authcontrol = require('../controllers/auth-controllers');

router.route('/').get(authcontrol.home)

module.exports = router;