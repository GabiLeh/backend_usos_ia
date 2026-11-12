const express = require("express")
const router = express.Router()

const Usuario = require('./controllers/usuario')
const usoIa = require('./controllers/usoia')

const rotaInicial = (req, res) => {
    res.json("Back-end respondendo")
}

router.get('/',rotaInicial)
router.post('/usuarios/login', Usuario.login)
router.post('/usuarios', Usuario.cadastrar)
router.get('/usuarios', Usuario.listar)
router.put('/usuarios/:id', Usuario.alterar)
router.delete('/usuarios/:id', Usuario.excluir)

router.post('/usoias', usoIa.cadastrar)
router.get('/usoia', usoIa.listar)
router.patch('/usoia/:id', usoIa.alterar)
router.delete('/usoia/:id', usoIa.excluir)
router.get('/usoia/resumo', usoIa.resumo)

module.exports = router