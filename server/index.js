
const express = require("express");
const cors = require('cors');
const app = express();         // ← define app first

app.use(cors());               // ← then use it
app.use(express.json());

const db = require("./models");


//Routers

const postsRouter = require("./routes/Posts")
//when ever a a requests ends in /posts, send it to be handle to postsRouter/Posts.js
app.use("/posts",postsRouter)


const commentsRouter = require("./routes/Comments")
app.use("/comments", commentsRouter)

const usersRouter = require("./routes/Users")
app.use("/auth", usersRouter)


//create table if they dont already exist
db.sequelize.sync().then(() => {
  app.listen(3001, () => {
    console.log("Server running on port 300");
  });
});
