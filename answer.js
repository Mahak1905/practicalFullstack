const http = require('http');
const fs = require('fs');
const os = require('os');

const port = 3000;
const file = "visitors.log";


http.createServer((req, res) => {

    //1. add visitor timestamp
    if(req.url == '/updateUser' && req.method == 'GET'){
        fs.appendFile(file, new Date().toISOString() + "\n", () => {
          res.end("Visitor added");  
        });
    }

    //2. show log file 
    else if(req.url == "/saveLog" && req.method == "GET"){
        fs.readFile(file, "utf8", (err,data) => {
            res.end(data);
        });
    }

    //3. backup log file 
    else if (req.url == "/backup" && req.method == "POST"){
        fs.copyFile(file, "backup.log", () => {
            res.end("Backup done");
        });
    }

    //4. clear log file 
    else if (req.url == "/clearLog" && req.method == "GET"){
        fs.writeFile(file, "", () => {
            res.end("log cleared");
        });
    }

    //5. server info in JSON
    else if (req.url == "/serverInfo" && req.method == "GET"){
        let info = {
            hostname: os.hostname(),
            platform: os.platform(),
            uptime: os.uptime()
        };
        res.writeHead(200, {"Content-Type": "application/json"});
        res.end(JSON.stringify(info));
    }
    else {
        res.end("Page Not Found");
    }

}).listen(port, () => {
    console.log("server is runnig on port number 3000");
});
