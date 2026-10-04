const Feed = require("../models/feedModel")
const logger=require('../logger')
const getAllFeeds=async(req,res)=>{
    logger.info("Get all feed accessed!");
    try {
        const feeds=await Feed.find({});
        return res.status(200).json(feeds)
    } catch (error) {
        logger.error(`${error.message} occured`)
        return res.status(500).json({message:error.message});
    }
    
}

const getFeedById=async(req,res)=>{
    logger.info("Getting feeds based on id!");
    try {
        const {id}=req.params
        const feedExist=await Feed.findById(id);
        if(feedExist){
            return res.status(200).json(feedExist);
        }
        return res.status(404).json({message:`Cannot find any feed with ID ${id}`})
        
    } catch (error) {
        logger.error(`${error.message} occured`)
       return res.status(500).json({message:error.message}); 
    }
}

const addFeed=async(req,res)=>{
    logger.info("Feed is added!");
    try {
        await Feed.create(req.body);
        return res.status(200).json({message:'Feed Added Successfully'})
        
    } catch (error) {
        logger.error(`${error.message} occured`)
       return res.status(500).json({message:error.message}); 
    }
}

const updateFeed=async(req,res)=>{
    logger.info('Feed is updated!');
    try {
        const {id}=req.params
        const updatedFeed=await Feed.findByIdAndUpdate(id,req.body,{new:true})
        if(updatedFeed){
            return res.status(200).json({message:'Feed Updated Successfully'});
        }
        return res.status(404).json({message:`Cannot find any feed with ID ${id}`})
        
    } catch (error) {
        logger.error(`${error.message} occured`)
       return res.status(500).json({message:error.message}); 
    }
}
const deleteFeed=async(req,res)=>{
    logger.info('Feed is deleted')
    try {
        const {id}=req.params
        const deletedFeed=await Feed.findByIdAndDelete(id)
        if(deletedFeed){
            return res.status(200).json({message:'Feed Deleted Successfully'});
        }
        return res.status(404).json({message:`Cannot find any feed with ID ${id}`})
        
    } catch (error) {
        logger.error(`${error.message} occured`)
       return res.status(500).json({message:error.message}); 
    }
}

module.exports={getAllFeeds,getFeedById,updateFeed,addFeed,deleteFeed}
