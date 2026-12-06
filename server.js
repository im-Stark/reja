const http = require("http");
const app = require("./app");

const server = http.createServer(app);
let PORT = 3000;
server.listen(PORT, function(){
    console.log(`This server is running successfully on port: ${PORT}`);
})