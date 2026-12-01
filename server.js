console.log('Web Serverni Boshlash!!');
const express  = require("express");
const app =express();
const http = require("http");
const fs = require("fs");

let user;

fs.readFile("database/user.json", "utf8", (err, data) =>{
    if(err){
        console.log("ERROR:", err)
    }else{
        user = JSON.parse(data)
    }
});

//1 Kirish code:
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({extanded: true}));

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

app.get("/", function( req,res){
    res.render("profile", {user : user});
})

app.get("/harid", function(req, res){
    res.render('harid')
});

app.get("/about", function(req, res){
    res.end(`<h1>Siz About sahifasidasiz</h1>`)
});

app.get("/gift", function(req, res){
    res.end(`<h1>Siz Sovg'a sahifasidasiz</h1>`)
});

const server = http.createServer(app);
let PORT = 3000;
server.listen(PORT, function(){
    console.log(`This server is running successfully on port: ${PORT}`);
})

// get - database dan malumotni olish uchun GET ishlatiladi (malumotni oqish uchun)
// post - malum bir malumotni ozi bilan olib keladi va malumotni database ga yozadi!
