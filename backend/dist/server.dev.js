"use strict";

var express = require('express');

var app = express();

var mongoose = require('mongoose');

var dotenv = require("dotenv");

dotenv.config();

var cors = require('cors');

app.use(cors());

var userRoute = require('./routes/userRoute');

app.use(express.json());
mongoose.connect(process.env.URL).then(function () {
  console.log("Database Connected succesfully");
  app.listen(process.env.PORT || 5000, function (err) {
    if (err) console.log(err);
    console.log("running server on port :", process.env.PORT);
  });
})["catch"](function (error) {
  console.log("error", error);
});
app.get("/profile", function (req, res) {
  res.send("Application is working");
});
app.use(userRoute);