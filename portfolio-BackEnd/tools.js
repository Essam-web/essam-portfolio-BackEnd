const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();

const toolSchema = new mongoose.Schema(
    {
        toolName : String 
})

const tool =  mongoose.model('tools' , toolSchema) ;

// add tool 

router.post('/' , async(req,res) => {
    const {toolName} = req.body ;
    const tools = await tool.insertMany(req.body) ;
    res.status(201).json(tools)
})

// edit tool by id 

router.put('/:id' , async(req,res) => {
    const {toolName} = req.body ;
    const tools = await tool.findByIdAndUpdate(req.params.id,{toolName},{new:true})
    res.status(201).json(tools)
})

// delete by id 

router.delete('/:id' , async(req,res) => {
    const tools = await tool.findByIdAndDelete(req.params.id)
    res.status(201).json(tools) ;
})

// get all tols 

router.get('/' , async(req,res) => {
    const tools = await tool.find({}) ;
    res.status(201).json(tools) ;
})


module.exports = router ;