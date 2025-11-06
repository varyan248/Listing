const User  = require("../models/user");    

module.exports.signUpGet = (req, res) => {
  res.render("users/signup.ejs");
};

module.exports.signUpPost = async (req, res) => {
  try {
    const { username, password, email } = req.body;
    const newUser = new User({ username, email });
    const registeredUser = await User.register(newUser, password);
    console.log(registeredUser);
    req.flash("success", "Welcome to your account!");
    res.redirect("/postings");
  } catch (e) {
    req.flash("error", e.message);
    res.redirect("/signup");
  }
};

module.exports.loginGet = (req, res) => {
  res.render("users/login.ejs");
};

module.exports.loginPost = (req, res) => {
  req.flash("success", "You are logged in!");

  // Use correct property name
  const redirectUrl = res.locals.redirectUrl || "/postings";

  // Clear session redirect
  req.session.redirectUrl = null;

  return res.redirect(redirectUrl); // <-- return ensures no double response
};

module.exports.logoutUser = (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    req.flash("success", "You are logged out!");
    res.redirect("/postings");
  });
};
