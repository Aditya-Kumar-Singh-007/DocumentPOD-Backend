const mongoose=require("mongoose");
const mongoURI=process.env.MONGODBURI||"mongodb://localhost:27017/documentPOD"

const connectToMongo=async ()=>{
   await mongoose.connect(mongoURI);
    console.log("connected to mongo Successfully")
}

module.exports=connectToMongo;