const user = require('../models/userModel');
const asynchandler = require('express-async-handler');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
require('dotenv').config();
// get all users
const getalluser=async(req,res)=>{
    try{
        const userdet = await user.find();
        res.status(200).json(userdet);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
// get user by id
const getuser=async(req,res)=>{
    try{
        const userdet = await user.findById(req.params.id);
        if(!userdet){
            res.status(404).json({ message: "User not found" });
        }
        res.status(200).json(userdet);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
// update user details
const updateuser=async(req,res)=>{
    try{
        const userdet = await user.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if(!userdet){
            res.status(404).json({ message: "User not found" });
        }
        res.status(200).json(userdet);
        
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
} 
// delete user details
const deleteuser=async(req,res)=>{
    try{
        const userdet = await user.findByIdAndDelete(req.params.id);
        if(!userdet){
            res.status(404).json({ message: "User not found" });
        }
        res.status(200).json({ message: "User deleted successfully" });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
}
// delete user skill details
const deleteskill = async(req,res)=>{
    try{
        const{id} = req.params;
        const userdet = await user.findById(id);

        if(!userdet){
            return res.status(404).json({message:"user not found"})
        }

        userdet.skilloffered = "";
        userdet.skillrequired = "";
        
    await userdet.save();
    res.status(200).json({
      message: "Skill deleted successfully",
      user: userdet
    });
            
    }
     catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// upload profile pic
const uploadProfilePic = async(req,res)=>{
    try{
        if(!req.file){
            return res.status(400).json({
                message:"No image uploaded"
            });
        }
        const imagePath = `/uploads/${req.file.filename}`;
        const updatedUser =
        await user.findByIdAndUpdate(
   req.params.id,
   {
    profilePic: imagePath
   },
   { new:true }
 );
 res.status(200).json({
   message:"Profile image uploaded",
   user: updatedUser
 });
    }
    catch(error){
        res.status(500).json({
            message:"server error",
            error:error.message
        })
    }
}


module.exports = { getalluser, getuser, updateuser, deleteuser, deleteskill,uploadProfilePic };
// update user details


