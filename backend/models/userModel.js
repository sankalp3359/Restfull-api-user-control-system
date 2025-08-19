const mongoose = require('mongoose');

// create schema for databse
const userSchema = new mongoose.Schema({
    name :{
        type: String,
        required: true
    },
    email: {
        type:String,
        unique: true,
        required: true
    },
    age:{
        type: Number
    } 
},
    {timestamps: true}                                                                
);



//Create Model for the Database


const User = mongoose.model('User',userSchema)   //User=collection name

module.exports = User;






