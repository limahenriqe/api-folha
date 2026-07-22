const express = require("express")

const router = express.Router()

const folhaController = require("../controller/folhaController")

router.get("/folha", folhaController.listarFolha)
router.post("/folha", folhaController.criarFolha)

module.exports = router