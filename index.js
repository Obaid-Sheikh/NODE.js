const express = require("express");
const userRouter = require("./routes/user")
const {connectMongoDb} = require("./connection.js")
const {logReqRes} = require("./middlewares")

const app = express();

app.use(express.urlencoded({ extended: false }));

app.use(logReqRes("log.txt"))

app.use(express.json());

connectMongoDb("mongodb://127.0.0.1:27017/first-dbs").then(()=>{
  console.log("mongodb connected !")
})
 
app.use("/api/users",userRouter);

app.listen(8000, () => {
  console.log("Server Started !");
});
