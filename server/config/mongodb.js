import mongoose from "mongoose";

const connectDB= async ()=>{

    mongoose.connection.on('connected',()=>{
        console.log("Database Connection Successfull ")});

    await mongoose.connect(`${process.env.MONGODB_URI}/Auth_project`)

}

export default connectDB;
