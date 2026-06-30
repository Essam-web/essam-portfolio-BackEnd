const express = require('express');
const mongoose = require('mongoose');
const router = express.Router(); 

const aboutSchema = mongoose.Schema({
    label : String ,
    value : String ,
}) ;

const About = mongoose.model('about' , aboutSchema ) ;


// Add contact 

router.post('/' , async(req,res) => {
    const {label , value} = req.body ;
    const about = await About.create({label , value});
    res.status(201).json(about) ;
})


// get About

router.get('/' , async(req,res) => {
    const about = await About.find({}) ;
    res.status(201).json(about) ;
})

// delelte About 

router.delete('/:id' , async(req,res) => {
    const about = await About.findByIdAndDelete(req.params.id) ;
    res.status(201).json(about);
})

// edit by id 

router.put('/:id' , async(req,res) => {
    const {label , value} = req.body ;
    const about = await About.findByIdAndUpdate(req.params.id ,{label , value} , {new:true} )
    res.status(201).json(about) ;
})



module.exports = router ;