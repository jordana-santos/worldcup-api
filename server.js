const express = require('express')
const app = express()
const swaggerUi = require('swagger-ui-express')
const swaggerJsdoc = require('swagger-jsdoc')
require('dotenv').config()

app.use(express.json())

const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: { title: 'World Cup API', version: '1.0.0' },
        servers: [{ url: 'http://localhost:3000' }]
    },
    apis: ['./blocks/**/*.js']
}

app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerJsdoc(swaggerOptions)))
app.use('/usuarios', require('./blocks/usuarios/routes'))
app.use('/palpites', require('./blocks/palpites/routes'))

app.get('/', (req, res) => res.json({ status: 'ok' }))

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))