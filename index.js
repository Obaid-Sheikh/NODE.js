const express = require("express");
const users = require("./MOCK_DATA.json"); 
const fs = require("fs")
const mongoose = require("mongoose");

const app = express()

app.use(express.urlencoded({extended : false}))

app.use((req,res,next)=>{

})

mongoose.connect("mongodb://127.0.0.1:27017/first-dbs")
.then(()=> console.log("mongoose connected"))
.catch((err)=> console.log(err))

const userSchema = new mongoose.Schema({
  first_name : {
    type : String,
    required : true 
  },

  last_name : {
    type : String
  },

  email : {
    type : String ,
    required : true , 
    unique : true,
  },

  jobTitle : {
    type : String
  },

  gender : {
    type : String
  },

})

const User = mongoose.model("user" ,userSchema)

app.get("/" ,(req,res)=>{
  return res.send("Hello everyone")
} )

app.get("/about" ,(req,res)=>{
  return res.send("Hello everyone")
} )

app.get("/users" ,(req,res)=>{
  const html = `
  <ul> 
    ${users.map((item)=>`<li>${item.first_name}</li>`).join("")}
  </ul>
  `
  res.send(html)
})

app.get("/api/users" , (req,res)=>{
  res.json(users)
})

app.get("/api/users/:id" , (req,res)=>{
  const id = Number(req.params.id)
  const reqUser = users.find((item) => item.id === id )
  return res.json(reqUser) 
})

app.post("/api/users" , (req,res)=>{
  const body = req.body
  console.log(body)
  if( !body || !body.first_name || !body.last_name || !body.email || !body.jobTitle || !body.gender ){
    return res.status(400).json({
      msg : "all fields are required"
    })
  }

  users.push({...body , id : users.length+1})
  fs.writeFile("./MOCK_DATA.json" , JSON.stringify(users) , (err,data)=>{
    res.status(201).json({ status : "pending", id : users.length})
  })
})

app.patch("/api/users" , (req,res)=>{
  // console.log("generate user");
  res.send("User updated GGs")
})

app.delete("/api/users" , (req,res)=>{
  // console.log("generate user");
  res.send("User deleted NT")
})
















app.listen(8000 , ()=>{
  console.log("Server Started !")
})