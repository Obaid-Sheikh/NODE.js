const express = require("express");
const users = require("./MOCK_DATA.json"); 
const fs = require("fs")

const app = express()

app.use(express.urlencoded({extended : false}))

app.use((req,res,next)=>{

})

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
  users.push({...body , id : users.length+1})
  fs.writeFile("./MOCK_DATA.json" , JSON.stringify(users) , (err,data)=>{
    res.json({ status : "pending", id : users.length})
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