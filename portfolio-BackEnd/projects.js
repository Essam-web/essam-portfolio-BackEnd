const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();


const projectSchema = new mongoose.Schema({
    title : String ,
    description : String ,
    stack : Array ,
    github : String ,
    live : String ,
    category : String  
}) ;


const Project = mongoose.model('projects' , projectSchema ) ;

// Add project 

router.post('/' , async(req,res) => {
    const {title ,description , stack , github , live , category } = req.body ;
    const newProject = await Project.create({title ,description , stack , github , live , category}) ;
    res.status(201).json(newProject) ;
})

// get all projects 

router.get('/' , async(req,res) => {
    const newProject = await Project.find({}) ;
    res.status(201).json(newProject)
})

// delete project by id 

router.delete('/:id' , async(req,res) => {
    const deletedProject = await Project.findByIdAndDelete(req.params.id) ;
    res.status(201).json(deletedProject) ;
} )


// edit by id 

router.put('/:id' , async(req,res) => {
    const {title ,description , stack , github , live , category } = req.body ;
    const updatedProject = await Project.findByIdAndUpdate(req.params.id , {title ,description , stack , github , live , category } , {new:true} ) ;
    res.status(201).json(updatedProject) ;
})

module.exports = router ;