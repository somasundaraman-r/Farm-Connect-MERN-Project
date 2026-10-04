const Livestock = require('../models/liveStockModel');
const logger = require('../logger');

const getAllLivestock = async (req, res) => {
    try {
        const livestock = await Livestock.find({});
        logger.info('Fetched all livestock records');
        res.status(200).json(livestock);
    } catch (error) {
        logger.error(`Error fetching livestock: ${error.message}`);
        res.status(500).json({ message: error.message });
    }
};

const getLivestockById = async (req, res) => {
    try {
        const livestock = await Livestock.findById(req.params.id);
        if (!livestock) {
            logger.warn(`Livestock not found with ID ${req.params.id}`);
            return res.status(404).json({ message: `Cannot find any livestock with ID ${req.params.id}` });
        }
        logger.info(`Fetched livestock with ID ${req.params.id}`);
        res.status(200).json(livestock);
    } catch (error) {
        logger.error(`Error fetching livestock by ID: ${error.message}`);
        res.status(500).json({ message: error.message });
    }
};

const addLivestock = async (req, res) => {
    try {
        await Livestock.create(req.body);
        logger.info('Livestock added successfully');
        res.status(200).json({ message: 'Livestock Added Successfully' });
    } catch (error) {
        logger.error(`Error adding livestock: ${error.message}`);
        res.status(500).json({ message: error.message });
    }
};

const updateLivestock = async (req, res) => {
    try {
        const updatedlivestock = await Livestock.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        if (!updatedlivestock) {
            logger.warn(`Livestock not found for update with ID ${req.params.id}`);
            return res.status(404).json({ message: `Cannot find any livestock with ID ${req.params.id}` });
        }
        logger.info(`Livestock updated with ID ${req.params.id}`);
        res.status(200).json({ message: 'Livestock Updated Successfully', livestock: updatedlivestock });
    } catch (error) {
        logger.error(`Error updating livestock: ${error.message}`);
        res.status(500).json({ message: error.message });
    }
};

const deleteLivestock = async (req, res) => {
    try {
        const deletedLivestock = await Livestock.findByIdAndDelete(req.params.id);
        if (!deletedLivestock) {
            logger.warn(`Livestock not found for deletion with ID ${req.params.id}`);
            return res.status(404).json({ message: `Cannot find any livestock with ID ${req.params.id}` });
        }
        logger.info(`Livestock deleted with ID ${req.params.id}`);
        res.status(200).json({ message: 'Livestock Deleted Successfully' });
    } catch (error) {
        logger.error(`Error deleting livestock: ${error.message}`);
        res.status(500).json({ message: error.message });
    }
};

const getLivestockByUserId = async (req, res) => {
    try {
        const { searchValue } = req.body;
        const livestock = await Livestock.find({
            userId: req.params.id,
            species: { $regex: searchValue, $options: 'i' }
        });
        logger.info(`Fetched livestock for user ID ${req.params.id} with search value "${searchValue}"`);
        res.status(200).json({ data: livestock });
    } catch (error) {
        logger.error(`Error fetching livestock by user ID: ${error.message}`);
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    updateLivestock,
    addLivestock,
    deleteLivestock,
    getAllLivestock,
    getLivestockById,
    getLivestockByUserId
};