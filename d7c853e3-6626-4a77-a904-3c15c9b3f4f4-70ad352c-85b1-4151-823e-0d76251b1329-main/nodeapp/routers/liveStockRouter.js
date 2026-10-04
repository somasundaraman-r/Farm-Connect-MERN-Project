const router = require('express').Router();
const { validateToken } = require('../authUtils');
const liveStockController = require('../controllers/liveStockController');

router.post('/addLivestock', validateToken , liveStockController.addLivestock);
router.get('/getAllLivestock',  validateToken, liveStockController.getAllLivestock);
router.get('/getLivestockById/:id', validateToken,liveStockController.getLivestockById);
router.post('/getLivestockByUserId/:id', validateToken, liveStockController.getLivestockByUserId);
router.put('/updateLivestock/:id',  validateToken, liveStockController.updateLivestock);
router.delete('/deleteLivestock/:id',  validateToken, liveStockController.deleteLivestock);

module.exports = router;