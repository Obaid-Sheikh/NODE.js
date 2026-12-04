const {add , sub} = require("./maths")
const fs = require("fs");


fs.writeFile('data.txt', 'Hello node.js' , (err)=>{
  if(err){
    console.log(err);
    return;
  }

  console.log("data written");
})

fs.appendFile("data.txt", "\n here's another ",(err)=>{
  if(err){
    console.log(err);
    return;
  }

  console.log('Data added succesfully ')
})

fs.readFile("data.txt",'utf-8',(err,data)=>{
  if(err){
    console.log(err);
    return;
  }

  console.log(data);
})










