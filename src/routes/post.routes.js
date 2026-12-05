const express = require('express');
const jwt = require('jsonwebtoken');

const router = express.Router();

router.post("/create", (req, res) => {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
            message: "Unauthorized"
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded.id; // Available if you want to link the post to the user
    } catch (err) {
        return res.status(401).json({
            message: "Token is invalid"
        });
    }

    res.status(201).json({
        message: "Post created successfully"
    });
});

module.exports = router;