
const express = require("express");
const { connectDB } = require("./config/database");
const app = express();
const cookieParser = require('cookie-parser')
const jwt = require('jsonwebtoken');
const cors = require('cors')


app.use(cors({
  origin:"http://localhost:5173",
  credentials: true
}))
app.use(express.json()); // middleware it convert req.body data from JSON to Object 
app.use(cookieParser()); // middleware for reading cookie


const authRouter = require("./routes/auth");
const profileRouter = require("./routes/profile");
const requestRouter = require("./routes/request");
const userRouter = require("./routes/user");

app.use("/", authRouter)
app.use("/",profileRouter)
app.use("/",requestRouter)
app.use("/",userRouter)

connectDB().then(() => {
  console.log("Database connected");
  app.listen(5000, () => {
    console.log("Server is running")
  });

}).catch(error => console.error(error));
