const { validateToken } = require('../authUtils');
const { getAllRequest, getRequestById, addRequest, updateRequest, deleteRequest, getRequestByUserId } = require('../controllers/requestController');

const requestRouter=require('express').Router();


requestRouter.get('/getAllRequest', validateToken ,getAllRequest);

requestRouter.get('/getRequestById/:id',validateToken, getRequestById);

requestRouter.get('/getRequestByUserId/:userId',validateToken, getRequestByUserId);

requestRouter.post('/addRequest',validateToken, addRequest);

requestRouter.put('/updateRequest/:id',validateToken, updateRequest);

requestRouter.delete('/deleteRequest/:id',validateToken, deleteRequest);

module.exports=requestRouter;


