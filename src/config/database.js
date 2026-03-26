const mongoose = require('mongoose');


const connectDB = async ()=>{
    await mongoose.connect("mongodb+srv://31852csaiml_db_user:WNI1HOj52fG02nVz@projects.mqdxemo.mongodb.net/devTinder")
}

module.exports={connectDB}