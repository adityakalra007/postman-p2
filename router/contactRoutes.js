const express = require('express');
const router = express.Router();

router.post("/",(req,res)=>{
    const{name,message} = req.body;
    res.send(`Hi! ${name}, We have Recieved ${message}`);
})