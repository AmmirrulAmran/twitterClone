const express = require('express')
const router = express.Router()
const { Posts } = require('../models') //destructuring the db

router.get('/',async(req,res)=>{
    //gets all the rows in DB
    const listOfPosts = await Post.findAll()
     res.json(listOfPosts)
})


router.post('/', async (req,res)=>{

    const post = req.body
    await Posts.create(post)
    res.json(post)
    
})

module.exports = router


