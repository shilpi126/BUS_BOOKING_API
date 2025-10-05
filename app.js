const express = require("express");
const app = express();
const db = require("./utils/db.connection");
const userRouter = require("./routes/userRoutes");
const busRouter = require("./routes/busesRoutes");


app.use(express.json());

app.get("/",(req,res)=>{
    res.send("Hello world")
})


app.use("/users", userRouter)
app.use("/buses", busRouter);

app.listen(3000,()=>{
console.log("Server is running on port 3000");
})
