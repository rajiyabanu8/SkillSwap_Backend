const express = require('express');
const router = express.Router();
const { register, login ,resetpassword} = require('../controllers/authentication');
router.post("/register", register);
router.post("/login", login);
router.post("/resetpassword", resetpassword);
module.exports = router;
