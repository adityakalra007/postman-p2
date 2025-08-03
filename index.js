const express = require("express");
const app = express();

const logger = require("./middleware/logger")
app.use(logger);

app.use(express.json());

const contactRouter = require("./router/contactRoutes")

app.use("/contact",contactRouter);

const PORT = 5000;
app.listen(PORT,()=>{
    console.log("Running...");
})