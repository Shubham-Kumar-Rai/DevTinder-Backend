const express = require("express");
const { connectDB } = require("./config/database");
const app = express();
const User = require("./models/user")

// app.use("/", (req, res) => {
//   res.send("Hello")
// })

app.post("/signup",async (req,res)=>{
  // creating a instance of User Model
  const user = new User({
    firstName: "Virat",
    lastName: "Kholi",
    emailId: "virat@gmail.com",
    password: "virat@123",
  })
  try{
      await user.save();
      res.send("User Added");
  } catch(err){
    res.status(400).send("Error saving the user:" + err.message)
  }
})

connectDB().then(() => {
  console.log("Database connected");
  app.listen(5000, () => {
    console.log("Server is running")
  });

}).catch(error => console.error("Not Connected"));
