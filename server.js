console.log('Web Serverni Boshlash!!');
const express  = require("express");
const app =express();
const http = require("http");

//1 Kirish code:
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({extanded: true}));

//2 Sessions:
//3 Views code
app.set("views", "views");
app.set("view engine", "ejs")

//4 Routing code

app.get("/", function(req, res){
    res.end(`<h1>Hello World by Joseph</h1>`)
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