import express from "express"
import cors from "cors"
import authRoutes from "./routes/auth"
import accountRoutes from "./routes/account"
import transferRoutes from "./routes/transfer"

const app = express()

app.use(cors()) // herkese acik simdilik
app.use(express.json())

// routes
app.use("/api/auth", authRoutes)
app.use("/api/accounts", accountRoutes)
app.use("/api/transfer", transferRoutes)

// ana sayfa
app.get("/", (req, res) => {
    res.json({ message: "Banking API calisiyor", tarih: new Date() })
})

// 404
app.use((req, res) => {
    res.status(404).json({ error: "endpoint bulunamadi" })
})

export default app
