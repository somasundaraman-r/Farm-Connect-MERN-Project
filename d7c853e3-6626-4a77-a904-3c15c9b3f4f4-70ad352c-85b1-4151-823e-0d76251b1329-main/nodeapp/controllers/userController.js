const { generateToken } = require('../authUtils');
const User = require('../models/userModel');
const logger = require('../logger');

const getUserByEmailAndPassword = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email, password });

        if (!user) {
            logger.warn(`Login failed: User not found with email ${email}`);
            return res.status(404).json({ message: "User not found" });
        }

        const token = generateToken({ userId: user._id });
        logger.info(`User logged in: ${user.userName} (ID: ${user._id})`);
        res.status(200).json({ userName: user.userName, role: user.role, token, id: user._id });
    } catch (error) {
        logger.error(`Error during login: ${error.message}`);
        res.status(500).json({ message: error.message });
    }
};

const addUser = async (req, res) => {
    try {
        await User.create(req.body);
        logger.info(`New user added: ${req.body.userName}`);
        res.status(200).json({ message: "Success" });
    } catch (error) {
        logger.error(`Error adding user: ${error.message}`);
        res.status(500).json({ message: error.message });
    }
};

const forgotPassword = async (req, res) => {
    const { email } = req.body;

    try {
        const user = await User.findOne({ email });
        if (user) {
            res.status(200).json({ verified: true });
        } else {
            res.status(404).json({ verified: false });
        }
    } catch (error) {
        console.error("Error verifying email:", error);
        res.status(500).json({ message: "Server error" });
    }
};


const resetPassword = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        user.password = password;
        await user.save();

        res.status(200).json({ message: 'Password reset successful' });
    } catch (error) {
        console.error('Error resetting password:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

module.exports = { addUser, getUserByEmailAndPassword, forgotPassword, resetPassword };