const express = require('express');

const router = express.Router();

const User = require("../models/User.js");

const Authmiddleware = require("../Middleware/authMiddleware.js");


// protected route
//get all users information
router.get('/', Authmiddleware, async (req, res) => {

  try {

    const data = await User.find();

    if (data.length === 0) {
      return res.status(404).json({ error: "No user found" });
    }

    console.log("Data fetched successfully");

    res.status(200).json({ response: data });

  } catch (err) {

    console.log(err);

    res.status(500).json({ error: "Internal Server Error" });

  }

});

module.exports = router;