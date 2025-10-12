const express = require("express")
const router = express.Router()
const app = express()
const porta = 3333

const mulheres = [
    {
        nome:'Madelu Lopes',
        imagem: 'https://avatars.githubusercontent.com/u/176135579?v=4',
        minibio: 'Desenvolvedora, Pesquisadora e Cientista de dados'
    },
    {
        nome: 'Iana Chan',
        imagem: '',
        minibio:' Fundadora da Programaria'
    },
    {
        nome: 'Nina da Hora',
        imagem:'',
        minibio: 'Hacker antiracista'
    }
]

function mostraMulheres(request, response){
    response.json(mulheres)

}

function mostraPorta (){
    console.log("Servidor criado e rodando na porta ", porta)
}

app.use(router.get('/mulheres', mostraMulheres ))
app.listen(porta, mostraPorta)