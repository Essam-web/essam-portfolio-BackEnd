const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();



const expreinceSchema = mongoose.Schema ({
    company : String ,
    role : String ,
    period : String ,
    type : String ,
    description : String ,
    stack : Array 
})

const Expreince = mongoose.model('expreine' , expreinceSchema)

// Add new expreince 
 router.post('/' , async(req,res) => {
    const {company , role , period , type , description , stack } = req.body ;
    const newExpreince = await Expreince.insertMany({company , role , period , type , description , stack })
    res.status(201).json(newExpreince)
 } )

// get All experince 

router.get('/' , async(req,res) => {
    const Expreinces = await Expreince.find({}) ;
    res.status(201).json(Expreinces);
})

// delete Experine by id

router.delete('/:id' , async(req,res) => {
    const deletedExpreince = await Expreince.findByIdAndDelete(req.params.id);
    res.status(201).json(deletedExpreince) ;
})

// edit experince by id 

router.put('/:id' , async(req,res)=>{
    const {company,role,period,type,description,stack} = req.body ;
    const updatedExpreince = await Expreince.findByIdAndUpdate(req.params.id , {company,role,period,type,description,stack} , {new:true} );
    res.status(201).json(updatedExpreince)
})
module.exports = router ;