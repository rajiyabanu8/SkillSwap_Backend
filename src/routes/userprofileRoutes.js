const express = require('express');
const router = express.Router();
const multer = require("multer");
const { getalluser, getuser,updateuser,deleteuser,deleteskill, uploadProfilePic } = require('../controllers/userProfileController');
const { protect } = require('../middleware/authMiddleware');
router.get("/getalluser", protect, getalluser);
router.get("/getuser/:id", protect, getuser);
router.put("/updateuser/:id", protect, updateuser);
router.delete("/deleteuser/:id", protect, deleteuser);
router.delete("/deleteskill/:id", protect, deleteskill);

// profile upload function
const storage = multer.diskStorage({
 destination:"uploads/",
 filename:(req,file,cb)=>{
   cb(null, Date.now()+"-"+file.originalname);
 }
});
const upload = multer({storage});
router.put(
"/upload-profile/:id",protect,
upload.single("profilePic"),
uploadProfilePic
);



module.exports = router;