const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();

const contactSchema = mongoose.Schema({
    label : String , 
    value : String ,
    href : String ,
    icon : String 
})

const Contact = mongoose.model('contact' , contactSchema)


// Add contact 

router.post('/' , async(req,res) => {
    const {label , value , href , icon } = req.body ;
    const contacts = await Contact.create({label , value , href , icon });
    res.status(201).json(contacts) ;
})

// get all contacts

router.get('/' , async(req,res) => {
    const contacts = await Contact.find({}) ;
    res.status(201).json(contacts) ;
})

// delelte contact by id 

router.delete('/:id' , async(req,res) => {
    const contacts = await Contact.findByIdAndDelete(req.params.id) ;
    res.status(201).json(contacts);
})

// edit by id 

router.put('/:id' , async(req,res) => {
    const {label , value , href , icon } = req.body ;
    const contacts = await Contact.findByIdAndUpdate(req.params.id ,{label , value , href , icon } , {new:true} )
    res.status(201).json(contacts) ;
})


module.exports = router ;