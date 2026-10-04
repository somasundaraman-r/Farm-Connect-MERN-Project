const { validateToken } = require('../authUtils');
const { getAllFeeds, deleteFeed, updateFeed, addFeed, getFeedById } = require('../controllers/feedController');

const feedRouter=require('express').Router();

feedRouter.get('/getAllFeeds',validateToken,getAllFeeds);

feedRouter.get('/getFeedById/:id',validateToken, getFeedById);

feedRouter.post('/addFeed',validateToken, addFeed);

feedRouter.put('/updateFeed/:id',validateToken, updateFeed);

feedRouter.delete('/deleteFeed/:id',validateToken, deleteFeed);

module.exports=feedRouter