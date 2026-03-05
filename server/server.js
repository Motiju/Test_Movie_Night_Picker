import { promises as fs } from "fs";
import express from "express";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

app.get("/get_data", async (req, res) => {
    try {
        const allData = await fs.readFile("./db/data.json")
        res.json(JSON.parse(allData))
    } catch (error) {
        res.send(`the problem is in get_data on the server: ${error}`)
    }
})

app.get("/get_seates", async (req, res) => {
    try {
        const allSeats = await fs.readFile("./db/seats.json")
        res.json(JSON.parse(allSeats))
    } catch (error) {
        res.send(`the problem is in get_seats on the server: ${error}`)
    }
})

app.listen(3000, () => {
    console.log("the server is ready on port 3000");
})