// var http = require("http");

// http
//   .createServer(function (req, res) {
//     res.writeHead(200, { "Conten-Type": "text/html" });
//     res.end("<h1>Hello World</h1>");
//   })
//   .listen(3000);

// console.log("Server started on localhost:3000;");

var http = require("http");

http
  .createServer((req, res) => {
    var path = req.url.replace(/\/?(?:\?.*)?$/, "").toLowerCase();
    switch (path) {
      case " ":
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end("Homepage");
        break;
      case "/about":
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end("About");
        break;
      default:
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("Not Found");
    }
  })
  .listen(3000);

console.log("Server is hosted ");
