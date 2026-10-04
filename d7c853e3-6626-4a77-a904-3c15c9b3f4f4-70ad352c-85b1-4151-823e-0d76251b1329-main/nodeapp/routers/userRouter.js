const { addUser, getUserByEmailAndPassword, forgotPassword, resetPassword } = require('../controllers/userController');

const router = require('express').Router();

router.post('/signup', addUser);
router.post('/login', getUserByEmailAndPassword);
router.post('/verifyEmail', forgotPassword)
router.post('/reset-password', resetPassword);
module.exports = router
