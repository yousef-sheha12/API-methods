const User = require('../models/user.model');
const generateJWT = require('../utils/generateJWT');
const httpStatusText = require('../utils/httpStatusText');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

require('dotenv').config();
const getAllUsers =async (req , res) => {
//    console.log(req.headers);

     // pagination
    const query = req.query;
    const limit = query.limit || 10;
    const page =query.page || 1;
    const skip = (page - 1) * limit;
    // get all courses from DB using course models
    const users = await User.find({},{"__v":false , "a":false , "password":false}).limit(limit).skip(skip);
    res.json({status:httpStatusText.SUCCESS , data: {users}})
};

const register = async(req , res , next) => {
    const {firstName , lastName , email , password , role} = req.body;

    const oldUser = await User.findOne({email:email});
    if(oldUser){
       const error = res.status(400).json({status:httpStatusText.FAIL , data:'user already exists'});
       return next(error);
    }


    // password Hashing
    const hashedPassword = await bcrypt.hash(password , 10);

    
    const newUser = new User({
       firstName,
       lastName,
       email,
       password:hashedPassword,
       role,
       avatar: req.file.filename
    });

    // generate JWT
     //  jwt.sign(payload , secret private key)
    const token = await generateJWT({email:newUser.email , id:newUser._id , role:newUser.role})
    newUser.token = token;

    await newUser.save();

    res.status(201).json({status:httpStatusText.SUCCESS , data: {user: newUser,token}});
};

const login = async(req , res , next) => {
    const {email , password} = req.body;
    if(!email && !password){
        const error = res.status(400).json({ status:httpStatusText.FAIL , data:'email and password are required'});
        return next(error);
    }

    const user = await User.findOne({email:email});
    if(!user){
        const error = res.status(400).json({data:'user not found' , status:httpStatusText.FAIL});
        return next(error);
    }
    const matchedPass = bcrypt.compare(password , user.password);

    if( matchedPass && user){
        // logged in successfully
       const token = await generateJWT({email:user.email , id:user._id , role:user.role})
        res.json({status:httpStatusText.SUCCESS , data: {token}})
    }else{
        const error = res.status(400).json({data:'email or password not valid' , status:httpStatusText.FAIL});
        return next(error);
    }
};

module.exports={
    getAllUsers,
    register,
    login
}