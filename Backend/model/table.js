import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {type:String},
    email: {type:String},
    password: {type:String},
    contact : {type:String},
    address : {type:String},
    profile : {type:String},
    userType: {type:String, default: "user"},
    createdAt: {type:Date, default: Date.now()},
    updatedAt: {type:Date, default: Date.now()},
});

export const userModel = mongoose.model("users", userSchema); //creating the table where userModel is the table's name

const newsSchema = new mongoose.Schema({
    title: {type:String},
    category: {type:String},
    city: {type: String},
    type: {type:String},
    url: {type:String},
    desc: {type:String},
    userId: {type:String},
    isApproved: {type:Boolean, default:false},
    createdAt: {type:Date, default: Date.now()},
    updatedAt: {type:Date, default: Date.now()}
})

export const newsModel = mongoose.model("news", newsSchema);


const contactSchema = new mongoose.Schema({
    name: {type:String},
    email: {type:String},
    phone: {type: String},
    message: {type:String},
    createdAt: {type:Date, default: Date.now()},
    updatedAt: {type:Date, default: Date.now()}
})

export const contactUsModel = new mongoose.model("contacts", contactSchema);