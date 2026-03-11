const express = require('express');

const router = express.Router();

const User = require("../models/User.js");

const jwt = require("jsonwebtoken");

//register user
router.post("/signin" , async (req , res)=>{
    try{
        const { name , age  , email , password} = req.body;
        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(400).json({msg : "user already exist"});
        }
        const newUser = new User({
            name , age , email , password
        });
        await newUser.save();

        res.status(201).json({
            message : "user registered successfully"
        })
    }
    catch(err){
      console.log(err);
        res.status(500).json({
            error : err.message
        })
    }
})


//login 
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );
    res.json({
      message: "Login successful",
      token: token
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

//eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5YjEwODMxZGE0YTA5MWE5YWYyNjgzZCIsImlhdCI6MTc3MzIwOTk1OSwiZXhwIjoxNzczMjEzNTU5fQ.URBmxSoQKWM5IPxCxGBnR5baF-p1-fcimHwmtaRjM2w