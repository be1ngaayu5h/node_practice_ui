// src/app.js
const mongoose = require("mongoose");
const express = require("express");
const app = express();
app.use(express.urlencoded({ extended: true }));

// view engine
app.set("view engine", "ejs");
app.set("views", "./views");

// schema
const userSchema = new mongoose.Schema({
  name: String,
  email_id: String,
  password: String,
});

const MyModel = mongoose.model("users", userSchema);

mongoose
  .connect("mongodb://127.0.0.1:27017/nodejs25")
  .then(() => console.log("Mongo DB Connected!"))
  .catch((err) => console.log("Mongo connection error:", err));

app.get("/register", (req, res) => {
  res.render("register");
});

app.get("/login", (req, res) => {
  res.render("login");
});

app.get("/users", async (req, res) => {
  try {
    const result = await MyModel.find();
    res.render("users", {
      data: result,
    });
  } catch (error) {
    res.send(error);
  }
});

app.post("/registerAction", async (req, res) => {
  try {
    const newUser = new MyModel({
      name: req.body.name,
      email_id: req.body.email_id,
      password: req.body.password,
    });
    await newUser.save();
    res.redirect("/users"); // after register, go to users list
  } catch (err) {
    res.send(err);
  }
});

app.listen(3000);
