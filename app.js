if(process.env.NODE_ENV != "production"){
  require("dotenv").config();
};

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const ExpressError = require("./utils/ExpressError.js");
const ejsMate = require("ejs-mate");
const methodOverride = require("method-override");
app.use(methodOverride("_method"));
const cookieParser = require("cookie-parser");
const session = require("express-session");
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local"); 
const User = require("./models/user.js"); 

app.use(cookieParser());

const sessionOptions = {
  secret : process.env.SECRET,
  resave : false,
  saveUninitializd : true,
  cookie : {
      expires : Date.now() + 7 * 24 * 60 * 60 * 1000,
      maxAge : 7 * 24 * 60 * 60 * 1000,
      httpOnly : true,
  }
}

app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  res.locals.currUser = req.user;
  next();
})

// app.get("/demoUser", async (req, res) => {
//   let user1 = new User({
//     email : "student@gmail.com",
//     username : "Student_1",
//   });
//  let regUSer = await User.register(user1, "hellowaryan");
// res.send(regUSer);
// })

const postingRouter = require("./routes/posting.js");
const reviewRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "public")));

main()
  .then(() => {
    console.log("Connection Successful");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb+srv://aaryan:posting243@cluster0.zmd7x9v.mongodb.net/");
}

//Start the server
app.listen(3000, () => {
  console.log("App is working");
});

//root path
app.get("/", (req, res) => {
  res.send("hi i am root");
});

app.use("/postings", postingRouter);
app.use("/postings/:id/reviews", reviewRouter);
app.use("/", userRouter);

//Review

app.all("*", (req, res, next) => {
  next(new ExpressError(404, "Page not found"));
});

app.use((err, req, res, next) => {
  let { status = 500, message = "Something went wrong" } = err;
  res.status(status).render("error.ejs", { message });
});
