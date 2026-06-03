const express = require('express')
const router = express.Router()
const pool = require('../../db')

/**
 * @swagger
 * /usuarios:
 *   post:
 *     summary: Create a user
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nome:
 *                 type: string
 *               email:
 *                 type: string
 *     responses:
 *       201:
 *         description: User created
 */

router.post('/', async (req, res) => {
    const { nome, email } = req.body
    try {
        const result = await pool.query(
            'INSERT INTO usuarios (nome, email) VALUES ($1, $2) RETURNING *',
            [nome, email]
        )
        res.status(201).json(result.rows[0])
    } catch (err) {
        res.status(500).json({ erro: err.message })
    }
})

module.exports = router