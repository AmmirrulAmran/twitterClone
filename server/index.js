//building our node js and express server

const express = require("express");
const cors = require("cors")
const app = express();
app.use(express.json())
app.use(cors())
const db = require("./models");


//Routers

const postsRouter = require("./routes/Posts")
//when ever a a requests ends in /posts, send it to be handle to postsRouter/Posts.js
app.use("/posts",postsRouter)



//create table if they dont already exist
db.sequelize.sync().then(() => {
  app.listen(3001, () => {
    console.log("Server running on port 300");
  });
});
