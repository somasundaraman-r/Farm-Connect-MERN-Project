const jwt = require('jsonwebtoken');
const logger = require('./logger');

const generateToken = (userId) => {
    try {
        const token = jwt.sign(userId, 'C0I3Ao9qNf7F2blgQ2w4p9pAfqcNRZ2x', { expiresIn: '1h' });
        logger.info(`Token generated for user ID: ${userId.userId}`);
        return token;
    } catch (error) {
        logger.error(`Error generating token: ${error.message}`);
        throw error;
    }
};

const validateToken = (req, res, next) => {
    const authHeader = req.header('Authorization');
    if (!authHeader?.startsWith('Bearer')) {
        logger.warn('Authorization header missing or malformed');
        return res.status(400).json({ message: "Authentication failed" });
    }

    const token = authHeader.substring(7);
    try {
        const decoded = jwt.verify(token, 'C0I3Ao9qNf7F2blgQ2w4p9pAfqcNRZ2x');
        logger.info(`Token validated for user ID: ${decoded.userId}`);
        next();
    } catch (error) {
        logger.error(`Token validation failed: ${error.message}`);
        res.status(400).json({ message: "Authentication failed" });
    }
};

module.exports = { generateToken, validateToken };









