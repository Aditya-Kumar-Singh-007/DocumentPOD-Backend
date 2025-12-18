const multer=require ("multer");
const path=require('path');

const storage=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,"uploads/");
    },
    filename:(req,file,cb)=>{
        cb(null,Date.now()+path.extname(file.originalname));
    },
});

const filetype=(req,file,cb)=>{
    const allowedTypes=["image/jpeg", "image/png", "application/pdf"];


if(allowedTypes.includes(file.mimetype)){
    cb(null,true);
}else{
    cb(new Error("Invalid file types"),false);
}
}

const upload=multer({
    storage,
    fileFilter:filetype,
    limits:{fileSize:1025*1024*9}
});
module.exports=upload;
