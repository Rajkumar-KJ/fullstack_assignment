const express = require('express');
const router = express.Router();
const { registerUser, loginUser } = require('../controllers/userController');

console.log("registerUser is", typeof registerUser);
console.log("loginUser is", typeof loginUser);

router.post('/register', registerUser);
router.post('/login', loginUser);

module.exports = router;
