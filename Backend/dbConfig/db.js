import mongoose from "mongoose";

export const connectDb = async()=> {
    const conn = await mongoose.connect("mongodb://127.0.0.1:27017/NewsPortal");
    if(conn){
        console.log("database connected successfully......");
    }
}

