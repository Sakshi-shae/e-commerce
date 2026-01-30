const userModel = require("../Models/User-model");
const { comparePass } = require("../utils/decryptPass");
const { hashPass } = require("../utils/encryptPass");
const { jsontoken } = require("../utils/GenrateToken");

const registerUser = async (req, res) => {
  try {
    let { fullname, password, email } = req.body;
    let ifUser = await userModel.find({ email: email });
    if (ifUser.length > 0) {     
      req.flash("message", "This email is already registered");
      return res.redirect("/"); // ✅ return added
    }
    const hashedPass = await hashPass(password);
    let user = await userModel.create({
      fullname,
      password: hashedPass,
      email,
    });
    const token = jsontoken(user);
    res.cookie("token", token);
    req.flash("message", "Account created, you can login now");
    return res.redirect("/"); // ✅ return added
  } catch (err) {
    return res.send(err.message); // ✅ return added
  }
};

const loginUser = async (req, res) => {
  try {
    let { email, password } = req.body;
    let ifUser = await userModel.findOne({ email: email });
    if (!ifUser) {
      req.flash("message", "Email or password is incorrect");
      return res.redirect('/'); // ✅ return added
    } else {
      let user = ifUser;
      let isMatch = await comparePass(password, user.password);
      if (!isMatch) {
        req.flash("message", "Email or password is incorrect");
        return res.redirect('/'); // ✅ return added
      }
      if (isMatch) {
        const token = jsontoken(user);
        res.cookie("token", token);
        console.log("redirecting");
        return res.redirect("/shop"); // ✅ return added
      }
    }
  } catch (error) {
    return res.send(error.message); // ✅ return added
  }
};

const logoutUser = (req, res) => {
  req.flash("message", "Logged out successfully");
  return res.clearCookie("token").redirect("/"); // ✅ return added
};

module.exports = { registerUser, loginUser, logoutUser };
