const express = require("express");
const Post = require("../models/Post");
const User = require("../models/User");
const auth = require("../middleware/auth");

const router = express.Router();

const populatePost = (query) =>
  query
    .populate("author", "name username avatarColor")
    .populate("comments.author", "name username avatarColor");

// @route  GET /api/posts?type=post|reel  -> feed (newest first)
router.get("/", async (req, res) => {
  try {
    const { type } = req.query;
    const filter = type ? { type } : {};
    const posts = await populatePost(Post.find(filter).sort({ createdAt: -1 }));
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: "Failed to load feed", error: err.message });
  }
});

// @route  POST /api/posts  -> create a post or reel
router.post("/", auth, async (req, res) => {
  try {
    const { text, type, videoUrl } = req.body;
    const postType = type === "reel" ? "reel" : "post";

    if (postType === "reel" && (!videoUrl || !videoUrl.trim())) {
      return res.status(400).json({ message: "A reel needs a video URL" });
    }
    if (postType === "post" && (!text || !text.trim())) {
      return res.status(400).json({ message: "Post text cannot be empty" });
    }

    const post = await Post.create({
      author: req.userId,
      type: postType,
      text: (text || "").trim(),
      videoUrl: postType === "reel" ? videoUrl.trim() : null,
    });
    const populated = await populatePost(Post.findById(post._id));
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: "Failed to create post", error: err.message });
  }
});

// @route  DELETE /api/posts/:id
router.delete("/:id", auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });
    if (post.author.toString() !== req.userId) {
      return res.status(403).json({ message: "You can only delete your own posts" });
    }
    await post.deleteOne();
    res.json({ message: "Post deleted" });
  } catch (err) {
    res.status(500).json({ message: "Delete failed", error: err.message });
  }
});

// @route  POST /api/posts/:id/like
router.post("/:id/like", auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    const liked = post.likes.some((id) => id.toString() === req.userId);
    if (liked) {
      post.likes.pull(req.userId);
    } else {
      post.likes.push(req.userId);
    }
    await post.save();
    res.json({ liked: !liked, likeCount: post.likes.length });
  } catch (err) {
    res.status(500).json({ message: "Like action failed", error: err.message });
  }
});

// @route  POST /api/posts/:id/comments
router.post("/:id/comments", auth, async (req, res) => {
  try {
    const { text } = req.body;
    if (!text || !text.trim()) {
      return res.status(400).json({ message: "Comment cannot be empty" });
    }
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    post.comments.push({ author: req.userId, text: text.trim() });
    await post.save();
    const populated = await populatePost(Post.findById(post._id));
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: "Failed to add comment", error: err.message });
  }
});

module.exports = router;
