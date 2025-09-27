const express = require('express')
require('dotenv').config();
const app = express()
const port = 3000

app.get('/', (req,res)=>{
    res.send("hello world from node developer")
})

app.get('/getzaid', (req,res)=>{
    res.send("hello from node zaid")
})

app.get('/login' , (req,res)=>{
    res.send('<h1>hello from login</h1>')
})

app.listen(process.env.PORT, ()=>{
    console.log(`example app listening on port ${process.env.PORT}`);
})