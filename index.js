const express=require("express");
const path=require("path");
const mongoose=require("mongoose");
const cookieParser=require("cookie-parser");

const userRouter=require("./routes/user");
const blogRouter=require("./routes/blog");

const Blog=require("./models/blog");

const app=express();
const PORT=8003; 

mongoose.connect('mongodb://localhost:27017/blogify').then((e)=>{console.log("MongoDB connected")});

app.set("view engine","ejs");
app.set("views",path.resolve("./views"));


//middlewares
app.use(express.urlencoded({extended:false}));
app.use(cookieParser());
const {checkForAuthCookie}=require("./middlewares/auth");
app.use(checkForAuthCookie('token'));
app.use((req, res, next) => {
  res.locals.user = req.user;
  next();
});
app.use(express.static(path.resolve("./public")));





app.get("/", async(req, res) => {
  const allBlogs=await Blog.find({});
  res.render("home", { user: req.user , blogs: allBlogs});
});


app.use('/user',userRouter);
app.use('/blog',blogRouter);



app.listen(PORT,()=>{console.log(`Server Started at PORT : ${PORT}`)}); // ()=> callback function