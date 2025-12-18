const mongoose = require("mongoose");
const {Schema}=mongoose;

const fileSchema=new Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
    },
    filename:{
        type:String,
        required:true,
    },
    filetype:{
        type:String,
        required:true
    },
    fileUrl:{
        type:String,
        required:true,
    },
    category:{
        type:String,
        default:"Document"
    },
    publicId: {
        type: String,
        required: true,
      },
      fileSize:{
        type:Number,
        required:true,
      },
    },
      {
        timestamps: true
      }

    
);

module.exports=mongoose.model("File", fileSchema);
