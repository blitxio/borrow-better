import { createServer } from "node:http"
import app from "./express.js"
import { env } from "./config/env.js"

const server = createServer(app)

server.listen(env.port, () => {
  console.log(`Server running on port ${env.port}...`)
})
