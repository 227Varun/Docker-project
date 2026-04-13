const express = require("express")
const mongoose = require("mongoose")

const app = express()

mongoose.connect("mongodb://mongo:27017/testdb")

app.get("/", (req,res)=>{
    res.send("Dockerized Node App Running")
})

app.listen(5000,()=>{
    console.log("Server running")
})