// 1. Importamos a "caixa de ferramentas" do express
const express = require("express");


// 2. Criamos um "Palco Específico" (router) usando uma ferramenta do express
const router = express.Router();

// A partir daqui, o seu código já estava perfeito!
const app = express();
const porta = 3333;

function mostraMulher(request, response) {
  response.json({
    nome: 'Madelu Lopes da Silva',
    imagem: 'https://avatars.githubusercontent.com/u/176135579?v=4',
    minibio: 'Desenvolvedora, Pesquisador e Cientista de dados'
  });
}

function mostraPorta() {
  console.log("Servidor criado e rodando na porta ", porta);
}

// Agora o router.get e o app.use funcionarão, pois 'router' existe!
router.get('/mulher', mostraMulher);
app.use(router);

app.listen(porta, mostraPorta);