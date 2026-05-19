import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { ConnectMongoDb } from "./Utils/mongodb.js";
import UrlsRoute from "./Routes/Urls.js";

dotenv.config();

ConnectMongoDb();


const app = express();
app.use(cors());
app.use(express.json());
app.use("/", UrlsRoute);

app.listen(5050, () =>{
    console.log("server is running at 5050")
})
