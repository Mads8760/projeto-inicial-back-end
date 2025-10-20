// Arquivo: mulheres.js

const express = require('express')
const router = express.Router()
const cors = require('cors')
const conectaBancoDeDados = require('./bancoDeDados')
conectaBancoDeDados()

const Mulher = require('./mulherModal')

// FUNÇÕES (Os "Músicos")
// ----------------------------------------------------

// GET
async function mostraMulheres(request, response) {
    try {
        const mulheresVindaDoBancoDeDados = await Mulher.find()
        response.json(mulheresVindaDoBancoDeDados)
    } catch (erro) {
        console.log(erro)
    }
}

// POST
async function criaMulher(request, response) {
    const novaMulher = new Mulher({
        nome: request.body.nome,
        imagem: request.body.imagem,
        minibio: request.body.minibio,
        citacao: request.body.citacao
    })

    try {
        const mulherCriada = await novaMulher.save()
        response.status(201).json(mulherCriada)
    } catch (erro) {
        console.log(erro)
    }
}

// PATCH
async function corrigeMulher(request, response) {
    try {
        const mulherEncontrada = await Mulher.findById(request.params.id)
        if (request.body.nome) {
            mulherEncontrada.nome = request.body.nome
        }
        if (request.body.minibio) {
            mulherEncontrada.minibio = request.body.minibio
        }
        if (request.body.imagem) {
            // CUIDADO: Havia um bug aqui, você estava substituindo o objeto inteiro. Corrigi.
            mulherEncontrada.imagem = request.body.imagem
        }
        if (request.body.citacao) {
             // CUIDADO: Outro bug aqui. Corrigi.
            mulherEncontrada.citacao = request.body.citacao
        }
        
        const mulherAtualizadaNoBancoDeDados = await mulherEncontrada.save()
        response.json(mulherAtualizadaNoBancoDeDados)
    } catch (erro) {
        console.log(erro)
    }
}

// DELETE
async function deletaMulher(request, response) {
    try {
        await Mulher.findByIdAndDelete(request.params.id)
        response.json({ message: 'Mulher deletada com sucesso!' })
    } catch (erro) {
        console.log(erro)
    }
}

// ROTAS (A "Partitura" ou "Setlist")
// ----------------------------------------------------
router.get('/mulheres', mostraMulheres)
router.post('/mulheres', criaMulher)
router.patch('/mulheres/:id', corrigeMulher)
router.delete('/mulheres/:id', deletaMulher)

// EXPORTAÇÃO (Entregando a partitura para o Dono do Teatro)
// ----------------------------------------------------
module.exports = router