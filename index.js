import express from "express"

import http from "http"

const app = express()

const server = http.createServer(app) 

app.get("/", (req, res) => {
    res.status(200).json({
        success: "true",
        message: "API working"
    })
})

server.listen(8000, "0.0.0.0", () => (
    console.info("server is running")
) )