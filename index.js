const express = require("express");
const fs = require("fs");
const mongoose = require("mongoose");

const app = express();

app.use(express.urlencoded({ extended: false }));

app.use(express.json());

app.use((req, res, next) => {
  console.log("hello from middle ware");
  next();
});


mongoose
  .connect("mongodb://127.0.0.1:27017/first-dbs")
  .then(() => console.log("mongoose connected"))
  .catch((err) => console.log(err));



app.listen(8000, () => {
  console.log("Server Started !");
});
