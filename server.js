require("dotenv").config()
const app = require("./app")
const sequelize = require("./src/config/database")

const PORT = 3003

sequelize.sync()

app.listen(PORT,()=> {
    console.log(`Servidor iniciando na porta ${PORT}`)
})