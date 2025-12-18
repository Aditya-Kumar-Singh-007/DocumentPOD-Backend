const jwt=require('jsonwebtoken');
const JWT_SECRET=process.env.JWT_SECRET;
const { handleError } = require('./errorHandler');

const fetchUser=(req,res,next)=>{
    const token =req.header("auth-token");

    if(!token){
        return res.status(401).send({error:"Validation failed !"});
    }
    try {
        const data=jwt.verify(token,JWT_SECRET);
        req.user=data.user;
        next();




    } catch (error) {
        const errorMessage = handleError(error, "JWT verification");
        res.status(401).json({ error: errorMessage });
    }

}
module.exports = fetchUser;