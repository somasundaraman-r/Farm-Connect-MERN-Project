const Request = require("../models/requestModel");
const logger = require("../logger");

const getAllRequest = async (req, res) => {
    try {
        const requests = await Request.find().populate('feedId').populate('livestockId').populate('userId');
        logger.info('Fetched all requests');
        return res.status(200).json(requests);
    } catch (error) {
        logger.error(`Error fetching all requests: ${error.message}`);
        return res.status(500).json({ message: error.message });
    }
};

const getRequestById = async (req, res) => {
    try {
        const { id } = req.params;
        const requestExist = await Request.findById(id).populate('feedId').populate('livestockId');
        if (requestExist) {
            logger.info(`Fetched request with ID ${id}`);
            return res.status(200).json(requestExist);
        }
        logger.warn(`Request not found with ID ${id}`);
        return res.status(404).json({ message: `Cannot find any request with ID ${id}` });
    } catch (error) {
        logger.error(`Error fetching request by ID: ${error.message}`);
        return res.status(500).json({ message: error.message });
    }
};

const getRequestByUserId = async (req, res) => {
    try {
        const { userId } = req.params;
        const requestByUserExist = await Request.find({ userId }).populate('feedId').populate('livestockId');
        if (requestByUserExist) {
            logger.info(`Fetched requests for user ID ${userId}`);
            return res.status(200).json(requestByUserExist);
        }
        logger.warn(`No requests found for user ID ${userId}`);
        return res.status(404).json({ message: `Cannot find any request with user ID ${userId}` });
    } catch (error) {
        logger.error(`Error fetching requests by user ID: ${error.message}`);
        return res.status(500).json({ message: error.message });
    }
};

const addRequest = async (req, res) => {
    try {
        await Request.create(req.body);
        logger.info('Request added successfully');
        return res.status(200).json({ message: 'Request Added Successfully' });
    } catch (error) {
        logger.error(`Error adding request: ${error.message}`);
        return res.status(500).json({ message: error.message });
    }
};

const updateRequest = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedRequest = await Request.findByIdAndUpdate(id, req.body, { new: true });
        if (updatedRequest) {
            logger.info(`Request updated with ID ${id}`);
            return res.status(200).json({ message: 'Request Updated Successfully' });
        }
        logger.warn(`Request not found for update with ID ${id}`);
        return res.status(404).json({ message: `Cannot find any request with ID ${id}` });
    } catch (error) {
        logger.error(`Error updating request: ${error.message}`);
        return res.status(500).json({ message: error.message });
    }
};

const deleteRequest = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedRequest = await Request.findByIdAndDelete(id);
        if (deletedRequest) {
            logger.info(`Request deleted with ID ${id}`);
            return res.status(200).json({ message: 'Request Deleted Successfully' });
        }
        logger.warn(`Request not found for deletion with ID ${id}`);
        return res.status(404).json({ message: `Cannot find any request with ID ${id}` });
    } catch (error) {
        logger.error(`Error deleting request: ${error.message}`);
        return res.status(500).json({ message: error.message });
    }
};

module.exports = {
    addRequest,
    getAllRequest,
    getRequestById,
    getRequestByUserId,
    updateRequest,
    deleteRequest
};
