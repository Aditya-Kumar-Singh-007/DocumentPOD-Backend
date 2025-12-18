require('dotenv').config();
const express= require('express');
const cors = require('cors');
const { generalLimiter } = require('./middleware/rateLimiter');
const connectToMongo=require('./config/db');
connectToMongo();
const app=express();
const port=process.env.PORT||5000;

app.use(cors());
app.use(generalLimiter);
app.use(express.json());

app.get('/',(req,res)=>{
    res.sendFile(__dirname + '/views/index.html');
})

app.use('/api/auth',require('./routes/auth'))
app.use('/api/files',require('./routes/files'))






app.listen(port,()=>{
    console.log(`Server is listening at http://localhost:${port}`)
})