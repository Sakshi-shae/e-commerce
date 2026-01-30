const express = require('express');
const router = express.Router();
const Product = require('../Models/Product-model');
const upload = require('../config/multer-config');

// Show product creation form
router.get('/create', (req, res) => {
    const success = req.flash('success') || '';
    const error = req.flash('error') || '';
    res.render('createProduct', { success, error });
});

// Handle product creation
router.post('/create', upload.single('image'), async (req, res) => {
    try {
        const { name, price, discount, bgcolor, panelcolor, textcolor } = req.body;

        const product = await Product.create({
            image: req.file ? req.file.buffer : null,
            name,
            price,
            discount,
            bgcolor,
            panelcolor,
            textcolor
        });

        req.flash('success', 'Product created successfully!');
        res.redirect('/product/create');
    } catch (err) {
        console.error(err);
        req.flash('error', 'Error creating product: ' + err.message);
        res.redirect('/product/create');
    }
});

// Show all products (shop page)
router.get('/shop', async (req, res) => {
    try {
        const products = await Product.find();
        const message = req.flash('message') || '';
        const error = req.flash('error') || '';
        res.render('shop', { products, message, error });
    } catch (err) {
        console.error(err);
        res.send('Error loading products: ' + err.message);
    }
});

router.get('/cart', (req, res) => {
    const cartItems = []; // Get cart items from DB or session
    res.render('cart', { cartItems });
});



module.exports = router;
