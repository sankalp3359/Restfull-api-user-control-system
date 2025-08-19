const express = require('express');
const mongoose = require('mongoose');
const User = require('../models/userModel');

const router = express.Router();

//1.Create (Post Method)  

router.post("/send", async (req, res) => {
    const { name, email, age } = req.body;

    try {
        const userAdded = await User.create({
            name: name,
            email: email,
            age: age
        })

        res.status(201).json(userAdded)
                                                                       
    } catch (error) {
        console.log(error)
        res.send(400).json({ error: error.message })
    }
})

 
//2.Read (Get Method)

router.get("/",async(req, res)=>{
    try {
        const showAll = await User.find()
        res.status(200).json(showAll)

    } catch (error) {
        console.log(error)
        res.send(500).json({ error: error.message })
    }
})

router.get("/:id", async(req,res)=>{
    const {id} = req.params;

    try{
        const singleUser =await User.findById({_id: id});
        res.status(200).json(singleUser)
    } catch (error) {
        console.log(error)
        res.send(500).json({ error: error.message })
    }    
})



router.delete("/:id",async(req, res)=>{
    const {id} = req.params;

    try{
        const DelUser =await User.findByIdAndDelete({_id: id});
        res.status(200).json(DelUser)
    } catch (error) {
        console.log(error)
        res.send(500).json({ error: error.message })
    }    
})

//5.Patch (update)

router.patch("/:id",async(req,res)=>{
    const{id} = req.params
    const{name} = req.body



    try{
        const updateUser =await User.findByIdAndUpdate(id,req.body,{
            new: true
        });

         
        res.status(200).json(updateUser)
    } catch (error) {
        console.log(error)
        res.send(500).json({ error: error.message })
    }   
})//6.Put (update)

module.exports = router; 

