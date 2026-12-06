console.log('Web Serverni Boshlash!!');
const express  = require("express");
const app =express();
const fs = require("fs");
const db = require('./server').db();

let user;

fs.readFile("database/user.json", "utf8", (err, data) =>{
    if(err){
        console.log("ERROR:", err)
    }else{
        user = JSON.parse(data)
    }
});
//MongoDB connect



//1 Kirish code:
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({extended: true}));

//2 Sessions:
//3 Views code
app.set("views", "views");
app.set("view engine", "ejs")

//4 Routing code

app.post("/create-item", (req,res) =>{
    console.log(req.body);
    res.json({test: "success"});
})
// profile page 

app.get("/author", function( req,res){
    res.render("profile", {user : user});
})

app.get("/", function(req, res){
    res.render('reja')
});

app.get("/about", function(req, res){
    res.end(`<h1>Siz About sahifasidasiz</h1>`)
});

app.get("/gift", function(req, res){
    res.end(`<h1>Siz Sovg'a sahifasidasiz</h1>`)
});

module.exports = app;

// get - database dan malumotni olish uchun GET ishlatiladi (malumotni oqish uchun)
// post - malum bir malumotni ozi bilan olib keladi va malumotni database ga yozadi!
