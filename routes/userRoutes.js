const express = require("express");
const router = express();
const { registerUser, loginUser, logoutUser } = require('../Controllers/authUserController');

// Authentication routes
router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/logout', logoutUser);

// Cart page route (User side)
// Cart page route (User side)
router.get('/cart', (req, res) => {
    // You can pass real cart data later
    res.render('cart'); 
});


module.exports = router;
