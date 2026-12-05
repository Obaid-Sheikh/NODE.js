const http = require('http');
const fs = require("fs");
const url = require("url");


const server = http.createServer((req,res)=>{
  if(req.url === "/favicon.ico") return res.end()

  const log = `${Date.now()} , ${req.url} , new request received!\n`
  const myUrl = url.parse(req.url , true);
  console.log(myUrl)

  fs.appendFile("data.txt",log , (err,data)=>{
    if(err){
      console.log(data)
    }

    else{
      switch(myUrl.pathname){
        case "/":
          res.end("this is HomePage");
          break;
        case "/about":
          const username = myUrl.query.myName
          res.end(`Hello ${username} this is aboutpage`);
          break;
        case "/contact":
          res.end("this is contacts");
          break;
      }
    }
  })

})

server.listen(3005 ,()=>
  console.log("server running smoothly >_<")
)

