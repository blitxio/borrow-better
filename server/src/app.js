import express from "express"
import pool from "./db/pool.js"

const app = express()

app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: "ok"
  })
})

app.get('/api/health/database', async (req, res) => {
  try {
    await pool.query('SELECT 1;');
    res.status(200).json({
      status: "ok"
    })
  } catch (error) {
    console.error(error.message)
    res.status(503).json({
      status: "error"
    })
  }
})

export default app
