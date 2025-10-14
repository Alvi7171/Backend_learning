import express from 'express';

const app= express();

import userModel from './models/user.js';
import dbConnection from './config/db.js';


app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.use(express.static('public'))
app.set('view engine', 'ejs');


//Base
app.get('/',(req,res)=>{
  res.render('indexes')
})

//Render 
app.get('/register',(req,res)=>{
  res.render('register')
})

//Submit
app.post('/register',async(req,res)=>{
  const {name,email,password}= req.body;
  const newUser= await userModel.create({
    name:name,
    email:email,
    password:password
  })
  res.send(newUser)
});


//Read 
app.get('/get-users',async(req,res)=>{
const users= await userModel.find();
res.send(users)
});


//Update
app.get('/update-users',async(req,res)=>{
  await userModel.findOneAndUpdate({
    name:'arafin rimu'
  },{
    name: 'Arefin Rimu'
  })
  res.send('user updated')
})

app.get('/delete-users',async(req,res)=>{
  await userModel.findOneAndDelete(
    {name:'albi rahman'}
  )
  res.send('User deleted')
})


//Rough Example
app.post('/get-form-data',(req,res)=>{
  console.log(req.body)
  res.send('data recieved')
})

const PORT= 3000
app.listen(PORT,()=>console.log(`Your server is running on http://localhost:${PORT}`))