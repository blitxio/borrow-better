import express from "express"

const app = express()

app.get('/health', (req, res) => {
  res.json({
    server_on: true
  })
})

export default app
