const http = require("http");
const mongodb = require("mongodb")


let db;
const connectionString = 'mongodb+srv://stark200626_db_user:HTZTQ6MjNpWGNfLv@cluster0.amlmtkx.mongodb.net/';



mongodb.connect(connectionString, 
    {
        useNewUrlParser: true, 
        useUnifiedTopology: true
    }, 
    (err, client) =>{
        if(err) console.log("ERROR on connection MongoDB");
        else{
            console.log("MongoDB connection success!")
            module.exports = client;
            const app = require("./app");
            // console.log(client)
            const server = http.createServer(app);
            let PORT = 3000;
            server.listen(PORT, function(){
            console.log(`This server is running successfully on port: ${PORT}`);
            })
        }
})