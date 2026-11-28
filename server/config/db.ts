import dns from "node:dns";
import mongoose from "mongoose";

dns.setServers(["8.8.8.8", "1.1.1.1"]);
console.log("MongoDB Entered");
const connectDB = async () =>{
    mongoose.connection.on('connected', ()=>{
        console.log("MongoDB Connected");
    })
    
    await mongoose.connect(process.env.MONGODB_URI as string)
}

export default connectDB;