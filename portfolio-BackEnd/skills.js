const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();


const skillsSchema = new mongoose.Schema(
    {
        category : String ,
        skills:[{
            name : String ,
            level : Number
        }]
    }
)

const skill = mongoose.model('skills',skillsSchema);

 // Add new skill
 
router.post('/' , async(req,res) => {
    const {category,skills} = req.body ;
    let existingCategory = await skill.findOne({category:category})
    if (existingCategory) {
        existingCategory.skills = existingCategory.skills.concat(skills)
        await existingCategory.save()
        return res.status(200).json(existingCategory) ;
    }
    else{
        const newCategory = await skill.create({category : category,skills : skills})
        return res.status(201).json(newCategory) ;
    }

})



// get all Skills

router.get('/' , async(req,res) => {
    const skills = await skill.find({}) ;
    res.status(201).json(skills) 
})


// delete skill by id

router.delete('/:id' , async(req,res) => {
    const id = req.params.id ;
    const skills = await skill.findByIdAndDelete(id) ;
    res.status(201).json(skills) ;
})


// edit skill by id

router.put('/:id' , async(req,res) => {
    const {category , skills} = req.body ;
    const newSkill = await skill.findByIdAndUpdate(req.params.id,{category,skills},{new:true});
    res.status(201).json(newSkill)
})

module.exports = router ;