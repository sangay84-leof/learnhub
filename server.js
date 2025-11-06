const express = require("express");
const router = require("./router/authentification");
const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

app.use("/api/auth", router)

const PORT1 = 3001;
app.listen(PORT1, ()=>{
    console.log(`Server is running on port ${PORT1}`);
})

