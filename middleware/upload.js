const multer=require ("multer");
const path=require('path');
const fs=require('fs');

// Ensure uploads directory exists
const uploadsDir = 'uploads/';
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,uploadsDir);
    },
    filename:(req,file,cb)=>{
        cb(null,Date.now()+path.extname(file.originalname));
    },
});

const filetype=(req,file,cb)=>{
    const allowedTypes=["image/jpeg", "image/png", "image/jpg", "application/pdf", "text/plain", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];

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
