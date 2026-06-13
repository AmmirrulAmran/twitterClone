const express = require('express')
const router = express.Router()
const { Comments } = require('../models');

const { validateToken } = require('../middlewares/AuthMiddleware');


router.get('/:postId', async (req,res)=>{
    const postId = req.params.postId
    const post = await Comments.findAll({where:{PostId: postId}}) //PostId column equal to our postId that we are passing
    res.json(post)
})


router.post('/', validateToken, async(req,res)=>{
    const comment = req.body
    const username = req.user.username
    comment.username = username 
    await Comments.create(comment)
    res.json(comment);
})

module.exports = router;