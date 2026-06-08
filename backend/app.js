import express from "express";
import cookieParse from "cookie-parser"
import cors from "cors"

import unuRoute from "./src/routes/unu.js"

const app = express()
app.use(cors ({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    Credential: true
}))
app.use(cookieParse())
app.use(express.json())

app.use("/api/unu", unuRoute)
export default app