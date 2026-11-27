import http from 'http';

const PORT = 3000;

const rotas = {
    "/alunos" : "we must return students data!!",
    "/hello" : "just another useless example hahaha!"
}

const server = http.createServer(
    (req, res) => {
        res.writeHead(200, {"Content-Type" : "text/plain"});
        res.end(rotas[req.url]);
    }
)

server.listen(PORT, 
    () => {
        console.log("server has started listening on port " + PORT);
    }
);