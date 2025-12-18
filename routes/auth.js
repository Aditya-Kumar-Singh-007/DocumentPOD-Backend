const express = require("express");
const router = express.Router();
const User = require("../schema/User");
const {body,validationResult}=require('express-validator');
const jwt=require('jsonwebtoken');
const JWT_SECRET=process.env.JWT_SECRET;
const bcrypt=require('bcryptjs');
const fetchUser=require('../middleware/fetchUser');
const { authLimiter } = require('../middleware/rateLimiter');
const { handleError } = require('../middleware/errorHandler');


//Route 1:create user

router.post("/createuser", authLimiter, [
    body('name','Enter a valid full name').isLength({min:3}),
    body('email','Enter a valid email id').isEmail(),
    body('password', 'Password must be atleast 5 characters').isLength({min:5})
] ,async (req, res) => {
    const result=validationResult(req);
    if(!result.isEmpty()){
        return res.status(400).json({error:result.array()});
    }
  try {
    let user = await User.findOne({ email: req.body.email });
    if (user) {
      return res.status(400).json({ error: "User already exist" });
    }

    const salt = await bcrypt.genSalt(10);
    const secPass=await bcrypt.hash(req.body.password,salt);

    user = User({
      name: req.body.name,
      email: req.body.email,
      password: secPass,
    });
    await user.save();
    const data={
        user:{
            id:user.id,
        }
    }
    const authToken = jwt.sign(data,JWT_SECRET);


    res.status(201).json({ success: "User created successfully",authToken});



  } catch (error) {
    const errorMessage = handleError(error, "User creation");
    return res.status(500).json({ error: errorMessage });
  }
});

//route 2: login

router.post('/login', authLimiter, [
    body('email', 'Enter valid mail').isEmail(),
    body('password','Password should be of min length 5').isLength({min:5}),
], async (req,res)=>{
    const result=validationResult(req);
    if(!result.isEmpty()){
        return res.status(400).json({success:"false",error:result.array()})
    }
    try {
        const {email,password}=req.body;
        let user= await User.findOne({email});
        if(!user){
            return res.status(400).json({error:"user does not exist"});
        }

        const comparePass=await bcrypt.compare(password,user.password);
        if(!comparePass){
            return res.status(400).send({error:"Invalid credentials"});
        }

        const data={
            user:{
                id:user.id,
            },
        }

        const authToken=jwt.sign(data,JWT_SECRET);
        res.status(200).json({success:"true",authToken})
    } catch (error) {
        const errorMessage = handleError(error, "Login");
        res.status(500).json({ error: errorMessage });
    }
})

//route 3: fetchuser
router.get('/fetchuser',fetchUser,async (req,res)=>{
    try {
        const userId=req.user.id;
        const data= await User.findById(userId).select("-password");
        res.json(data);


    } catch (error) {
        const errorMessage = handleError(error, "Fetch user");
        res.status(500).json({ error: errorMessage });
    }
})


module.exports=router;