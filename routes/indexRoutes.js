const express = require('express');
const router = express.Router(); // ✅ use Router(), not express() for modular routes
const ProductSchema = require('../Models/Product-model');
const islogeedin = require('../middlewares/isLogeedIn'); // your JWT middleware
const ProductModel = require('../Models/Product-model');
const userModel = require("../Models/User-model");

// Home page
router.get("/", (req, res) => {
    const error = req.flash("error");
    const message = req.flash("message");
    res.render("index", { message, error, loggedin: false });
});

// Shop page - protected
// router.get('/shop', islogeedin, async (req, res) => {
//     try {
//         const products = await ProductSchema.find(); // Fetch products
//         console.log(products); // Debug

//         const message = req.flash('message');
//         const error = req.flash('error');
//        let success =  req.flash("success");
//        res.render("shop", {products, success});
//         res.render('shop', { products, message, error, user: req.user });
//     } catch (err) {
//         console.error(err);
//         req.flash('error', 'Failed to load products');
//         res.redirect('/');
//     }
// });

router.get("/shop",  islogeedin, async function (req, res){
  let products = await ProductModel.find();
   let success =  req.flash("success");
       res.render("shop", {products, success});
        
})


router.get("/cart", islogeedin, async (req, res) => {
    try {
        const user = await userModel.findOne({ email: req.user.email }).populate('cart');

        const products = user.cart;

        // Calculate total dynamic bill for all products
        const bill = products.reduce((total, product) => {
            const price = Number(product.price) || 0;
            const discount = Number(product.discount) || 0;
            const platformFee = 20; // fixed per product
            return total + (price - discount + platformFee);
        }, 0);

        res.render("cart", { products, bill });
    } catch (error) {
        console.log(error);
        res.redirect("/shop");
    }
});


// Remove product from cart
router.get("/removefromcart/:productid", islogeedin, async (req, res) => {
    try {
        const user = await userModel.findOne({ email: req.user.email });

        if (!user) {
            req.flash("error", "User not found");
            return res.redirect("/cart");
        }

        // Remove the product ID from user's cart array
        user.cart = user.cart.filter(
            (prodId) => prodId.toString() !== req.params.productid
        );

        await user.save();
        req.flash("success", "Product removed from cart");
        res.redirect("/cart");
    } catch (error) {
        console.log(error);
        res.redirect("/cart");
    }
});





// module.exports = router;


// Cart page - protected
router.get("/addtocart/:productid", islogeedin, async function (req, res) {
  // Await the user fetch
  let user = await userModel.findOne({ email: req.user.email });

  // Initialize cart if undefined
  if (!user.cart) {
    user.cart = [];
  }

  // Add product to cart
  user.cart.push(req.params.productid);
  await user.save();

  req.flash("success", "Added to cart");
  res.redirect("/shop");
});


module.exports = router;
