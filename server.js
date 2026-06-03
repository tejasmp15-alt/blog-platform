const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let posts = [];
let comments = [];

app.get("/posts", (req, res) => {
    res.json(posts);
});

app.post("/posts", (req, res) => {
    const post = {
        id: Date.now(),
        title: req.body.title,
        content: req.body.content
    };

    posts.push(post);
    res.json(post);
});

app.post("/comments", (req, res) => {
    const comment = {
        postId: req.body.postId,
        text: req.body.text
    };

    comments.push(comment);
    res.json(comment);
});

app.get("/comments/:postId", (req, res) => {
    const result = comments.filter(
        c => c.postId == req.params.postId
    );

    res.json(result);
});

app.listen(5000, () => {
    console.log("Server Running");
});
