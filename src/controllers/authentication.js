const user = require('../models/userModel');
const asynchandler = require('express-async-handler');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
require('dotenv').config();
const register = asynchandler(async (req,res) => {
    const {name, email, password, role} = req.body;
    if(!name || !email || !password || !role){
        res.status(400);
        throw new Error("please fill the fields")
    }
    // if user exists or not
    const userExist= await user.findOne({email:email})
    if(userExist){
        res.status(400);
        throw new Error("User already exists")
    }
    // Password hashing
    const salt = await bcrypt.genSalt(parseInt(process.env.SALT));
    console.log(salt);
    const hashedPassword = await bcrypt.hash(password, salt);
    console.log(hashedPassword);

    //save
    const userdet = await user.create({
        name:name,
        email:email,
        role: role,
        password:hashedPassword
    });
    // to display in postman
    if(userdet){
        res.status(200).json({
            _id : userdet.id,
            name : userdet.name,
            email : userdet.email,
            role : userdet.role,
            
        });
    }
});
const login = asynchandler(async (req,res) => {
    const {email, password, role}= req.body;

    const userExist = await user.findOne({email:email})

     if (!userExist) {
    res.status(401);
    throw new Error("User not found");
  }

    // 2. Check password
  const isMatch = await bcrypt.compare(password, userExist.password);
  if (!isMatch) {
    res.status(401);
    throw new Error("Invalid password");
  }
//   3. Check role
    if (userExist.role !== role) { 
    res.status(401);
    throw new Error("Access denied, role mismatch");
  }

//   3. Check role
//     if (userExist.role !== 'admin' && userExist.role !== 'user') { 
//     res.status(403);
//     throw new Error("Access denied, insufficient permissions");
//   }
    
    // 3. Success response
  res.status(200).json({
    _id: userExist._id,
    name: userExist.name,
    email: userExist.email,
    role: userExist.role,
    token: generatetoken(userExist._id, userExist.role),
  });
});
// generate token
const generatetoken = (id,role)=>{
    const token = jwt.sign({id,role},process.env.JWT_SECRET,{
        expiresIn : '30d'
    });
    console.log(token);
    return token;
}

// reset password
const resetpassword = asynchandler(async (req,res) => {
    const {email, newPassword} = req.body;
    const userExist = await user.findOne({email:email})
    if (!userExist) {
        res.status(404);
        throw new Error("User not found");
    }

    // Hash the new password
    const salt = await bcrypt.genSalt(parseInt(process.env.SALT));
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    // Update the user's password
    userExist.password = hashedPassword;
    await userExist.save();

    res.status(200).json({ message: "Password reset successfully" });
});

module.exports = {register,login,resetpassword};
