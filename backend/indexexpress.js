const express=require('express');
const cors=require('cors');
const fs=require('fs').promises
const dbconn=require('./database/dbconn')
const mongoose=require('mongoose')

const PORT=4005;
const app=express();
app.use(cors()); // middleware to handle cors origin
app.use(express.json()); //middleware to handle json conversion
app.get('/',(req,res)=>{
    res.setHeader('Content-Type','text/html')
res.send("<h2>Welcome to Express</h2>");
})


app.post("/login",(req,res)=>{
    res.setHeader('Content-Type','application/json');
    res.send({msg:"Hiii at /login"})
})

app.post("/register",(req,res)=>{
   res.setHeader('Content-Type','application/json')
   const {name,email,password }=req.body;
   console.log("hii"+name+email+password);
   res.send({msg:"at /register api"})
})


// app.post("/login",(req,res)=>{
// res.setHeader('Content-Type','application/json')
//    res.send({msg:"at /login api"})
// })

app.listen(PORT,async()=>{
    await dbconn();
    console.log("Server is working on Port:"+PORT)
})