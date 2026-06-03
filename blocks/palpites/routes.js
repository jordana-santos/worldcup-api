const express = require('express')
const router = express.Router()
const pool = require('../../db')

/**
 * @swagger
 * /palpites:
 *   post:
 *     summary: Submit a guess
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               usuario_id:
 *                 type: integer
 *               jogo:
 *                 type: string
 *               placar:
 *                 type: string
 *     responses:
 *       201:
 *         description: Guess created
 *   get:
 *     summary: List all guesses
 *     responses:
 *       200:
 *         description: List of guesses
 */

router.post('/', async (req, res) => {
    const { usuario_id, jogo, placar } = req.body
    try {
        const result = await pool.query(
            'INSERT INTO palpites (usuario_id, jogo, placar) VALUES ($1, $2, $3) RETURNING *',
            [usuario_id, jogo, placar]
        )
        res.status(201).json(result.rows[0])
    } catch (err) {
        res.status(500).json({ erro: err.message })
    }
})

router.get('/', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT p.*, u.nome FROM palpites p JOIN usuarios u ON p.usuario_id = u.id ORDER BY p.criado_em DESC'
        )
        res.json(result.rows)
    } catch (err) {
        res.status(500).json({ erro: err.message })
    }
})

module.exports = router