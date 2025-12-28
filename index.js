require('dotenv').config();
const express=require('express');
const app=express();
const port=process.env.PORT ||3000;

app.get('/',(req,res)=>{
    res.send("hello world");
})

app.get('/raju',(req,res)=>{
    res.send("hello raju");
})

app.get('/twitter',(req,res)=>{
res.send("hello krishna");
})
app.get('/login',(req,res)=>{
    res.send('<h1 style="color:red";>please login at twitter</h1>');
})
app.listen(port,() => {
    console.log(`Example app listening on port ${port}`);
})