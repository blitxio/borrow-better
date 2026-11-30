import 'dotenv/config'

const required = ["SESSION_SECRET", "CLIENT_URL", "DATABASE_URL"]

for (const name of required) {
  if (!process.env[name] || process.env[name].trim() === "") {
    throw new Error(`[Startup Error] Missing required environment variable: ${name}`)
  }
}

const port = Number(process.env.PORT ?? 5000)
if (Number.isNaN(port) || port <= 0) {
  throw new Error(`[Startup Error] Invalid PORT value: ${process.env.PORT}`)
}

const nodeEnv = process.env.NODE_ENV || "development"

export const env = Object.freeze({
  port: port,
  nodeEnv: nodeEnv,
  clientUrl: process.env.CLIENT_URL,
  sessionSecret: process.env.SESSION_SECRET,
  databaseUrl: process.env.DATABASE_URL,
})
