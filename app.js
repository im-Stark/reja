console.log("Web Serverni Boshlash!!");
const express = require("express");
const app = express();
const fs = require("fs");
const mongodb = require("mongodb");

let user;

fs.readFile("database/user.json", "utf8", (err, data) => {
  if (err) {
    console.log("ERROR:", err);
  } else {
    user = JSON.parse(data);
  }
});

//MongoDB connect
const db = require("./server").db();

//1 Kirish code:
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//2 Sessions:
//3 Views code
app.set("views", "views");
app.set("view engine", "ejs");

//4 Routing code

//create
app.post("/create-item", (req, res) => {
  console.log("user entered /create-item");
  // console.log(req.body.reja);
  // res.json({ test: "success" });
  const new_reja = req.body.reja;
  db.collection("plans").insertOne({ reja: new_reja }, (err, data) => {
    // console.log(data.ops);
    res.json(data.ops[0]);
  });
});
//DELETE
app.post("/delete-item", (req, res) => {
  const id = req.body.id;
  console.log(id);
  db.collection("plans").deleteOne(
    { _id: new mongodb.ObjectId(id) },
    function (err, data) {
      res.json({ status: "success" });
    },
  );
});

//UPDATE

app.post("/edit-item", (req, res) => {
  const data = req.body;
  console.log(data);
  db.collection("plans").findOneAndUpdate(
    {
      _id: new mongodb.ObjectId(data.id),
    },
    { $set: { reja: data.new_input } },
    function (err, data) {
      res.json({ state: "success" });
    },
  );
  // res.end("done");
});

//DELETE ALL

app.post("/delete-all", (req, res) => {
  if (req.body.delete_all) {
    db.collection("plans").deleteMany(function () {
      res.json({ state: "all plans deleted" });
    });
  }
});

app.get("/", function (req, res) {
  console.log("user entered /");
  db.collection("plans")
    .find()
    .toArray((err, data) => {
      if (err) {
        console.log(err);
        res.end("Something went wrong!");
      } else {
        console.log(data);
        res.render("reja", { items: data });
      }
    });
});

// profile page

app.get("/author", function (req, res) {
  res.render("profile", { user: user });
});
app.get("/about", function (req, res) {
  res.end(`<h1>Siz About sahifasidasiz</h1>`);
});

app.get("/gift", function (req, res) {
  res.end(`<h1>Siz Sovg'a sahifasidasiz</h1>`);
});

module.exports = app;

// get - database dan malumotni olish uchun GET ishlatiladi (malumotni oqish uchun)
// post - malum bir malumotni ozi bilan olib keladi va malumotni database ga yozadi!
