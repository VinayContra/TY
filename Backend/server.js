const app = require('./app')
const database = require('./database/db');
const http = require('http');
database();

const port = 3000;

const server = http.createServer(app);

server.listen(port, () => {
    console.log("server is runnig on the", port);
})