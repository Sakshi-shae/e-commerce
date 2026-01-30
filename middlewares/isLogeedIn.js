const jwt = require('jsonwebtoken');
const userModel = require('../Models/User-model');
require('dotenv').config();

module.exports = async (req, res, next) => {
    if (!req.cookies.token) {
        req.flash("message", "You need to login first");
        return res.redirect('/');
    }

    console.log("token found");

    try {
        // ✅ Place it here
        let decoded = jwt.verify(req.cookies.token, process.env.JWT_KEY || 'fallbackJWTSecret');

        let userDB = await userModel.findOne({ _id: decoded.id });
        req.user = userDB; // attach user info to request
        next(); // proceed to protected route
    } catch (err) {
        req.flash("message", err.message);
        return res.redirect('/');
    }
};
