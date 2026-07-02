import express from "express";
import cors from "cors";
import urlRouter from "./routes/urlRoutes.js";

const app=express();
app.use(cors());
app.use(express.json());

app.use("/api",urlRouter);

const port = 5000;

app.listen(port,() => console.log(`Server Running in port ${port}`));