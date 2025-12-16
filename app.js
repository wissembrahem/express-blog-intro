import express from "express";
import players from "./data.js"

const app = express();
const port = 3010;

app.use(express.static("public"))

app.get('/', (req, res) => {
    res.send("Server del mio blog")
})

app.get('/players', (req, res) => {
    res.json(players)
})

app.listen(port,() => {
    console.log(`${port}`)
})