// Arquivo: server.js

require('dotenv').config()

const express = require("express")
const rotasDasMulheres = require('./mulheres') // Importando a partitura

const app = express()
app.use(express.json()) // Contratando o tradutor
const cors = require('cors')
app.use(cors())
const porta = 3333

app.use(rotasDasMulheres) // Dizendo ao teatro para usar a partitura importada

function mostraPorta() {
    console.log("Servidor criado e rodando na porta ", porta)
}

app.listen(porta, mostraPorta) // Abrindo as portas do teatro