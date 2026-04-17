const express = require("express");
const app = express();

app.use(express.json());

// Allow requests from the React frontend
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  next();
});

const posts = [];
let nextPostId = 1;

// GET /posts — return all posts
app.get("/posts", (req, res) => {
  res.json(posts);
});

// POST /posts — create a new post
app.post("/posts", (req, res) => {
  const post = {
    id: nextPostId++,
    name: req.body["name"],
    content: req.body["content"],
    comments: [],
  };
  console.log(`Adding new post: ${JSON.stringify(post)}`);
  posts.push(post);
  res.status(201).json(post);
});

// GET /posts/:id — return a single post (without comments array)
app.get("/posts/:id", (req, res) => {
  const post = posts.find((p) => p.id === parseInt(req.params.id));
  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }
  const { comments, ...postData } = post;
  res.json(postData);
});

// GET /posts/:id/comments — return comments for a post
app.get("/posts/:id/comments", (req, res) => {
  const post = posts.find((p) => p.id === parseInt(req.params.id));
  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }
  res.json(post.comments);
});

// POST /posts/:id/comments — add a comment to a post
app.post("/posts/:id/comments", (req, res) => {
  const post = posts.find((p) => p.id === parseInt(req.params.id));
  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }
  const comment = { comment: req.body["comment"] };
  console.log(`Adding comment to post ${post.id}: ${JSON.stringify(comment)}`);
  post.comments.push(comment);
  res.status(201).json(comment);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
