
import express from 'express'
import dotenv from "dotenv"
import cors from "cors"
import { isDbConnected } from "./config/db.js"
import authRoute from "./routes/auth.route.js"


dotenv.config()
const app = express()
app.use(express.json())

const allowedOrigins = ["http://localhost:5173"]

app.use(cors({
  origin: allowedOrigins,
  methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Authorization", "Content-Type"]
}))
app.use("/api/v1", authRoute)


const port = process.env.PORT

app.use((req, res, next) => {
  const error = new Error(`Route not found`)
  res.status(404)
  next(error)
})

app.use((error, req, res, next) => {
  res.status(500).json({
    message: error.message || 'Internal server error'
  })
})

app.listen(port, async () => {
  console.log(`server is running on port ${port}`)
  await isDbConnected()
})

