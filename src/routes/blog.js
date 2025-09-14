const express = require('express');
const router = express.Router();
// const Blog = require('../models/blog');

// Route to render the add blog page
router.get('/add', (req, res) => {
    res.render('add-blog.ejs');
});

// Route to handle adding a new blog post
router.post('/add', async (req, res) => {
    const { title, content } = req.body;
    // const newBlog = new Blog({ title, content });
    // await newBlog.save();
    res.redirect('/blogs');
});





// Route to display all blogs
router.get('/', async (req, res) => {
        console.log("i came here 3");
    // const blogs = await Blog.find();
    res.render('all-blogs', { blogs: [
        {id: 1, title: "ABC", content: "jkhkdsf fksdkf ksd fk"},
        {id: 2, title: "DEF", content: "jkhkdsf fkfdgdfsdkf ksd fk"}
    ] });
});

router.get('/blogs', async (req, res) => {
        console.log("i came here 2");
    res.redirect('/');
});

router.post('/', async (req, res) => {
    console.log("i came here 1");
    res.redirect('/blogs');
});


// Route to render the edit blog page
router.post('/edit/:id', async (req, res) => {
    // const blog = await Blog.findById(req.params.id);
    res.send({message: 'Edit blog feature coming soon!', data: {id: "test", title: "test", content: "test"}});
});

// Route to handle deleting a blog post
router.post('/delete/:id', async (req, res) => {
    // await Blog.findByIdAndDelete(req.params.id);
    res.send({message: 'Delete blog feature coming soon!'});
});

module.exports = router;