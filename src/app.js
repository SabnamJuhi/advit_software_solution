const express = require("express")
const cors = require("cors")

const mailRoutes = require("./routes/mail.routes")

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api", mailRoutes)

app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK" })
})

module.exports = app
