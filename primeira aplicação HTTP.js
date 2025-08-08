var http = require("http");

http.createServer(function(requisicao,resposta){
    resposta.end("<h1>bem vindo ao meu site!</h1><br><h4>guiadoprogramador.com</h4>");
}).listen(9482);

console.log("Meu servidor está rodando!")

   
