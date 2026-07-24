const express = require("express");
const User = require("../models/User");
const Post = require("../models/Post");
const auth = require("../middleware/auth");

const router = express.Router();

// @route  GET /api/users?q=search   -> list users (for Discover page)
router.get("/", async (req, res) => {
  try {
    const { q } = req.query;
    const filter = q
      ? {
          $or: [
            { name: { $regex: q, $options: "i" } },
            { username: { $regex: q, $options: "i" } },
          ],
        }
      : {};
    const users = await User.find(filter).sort({ createdAt: -1 }).limit(100);
    res.json(users.map((u) => u.toSafeObject()));
  } catch (err) {
    res.status(500).json({ message: "Failed to load users", error: err.message });
  }
});

// @route  GET /api/users/me
router.get("/me", auth, async (req, res) => {
  const user = await User.findById(req.userId);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user.toSafeObject());
});

// @route  GET /api/users/:username
router.get("/:username", async (req, res) => {
  try {
    const user = await User.findOne({ username: req.params.username.toLowerCase() });
    if (!user) return res.status(404).json({ message: "User not found" });

    const posts = await Post.find({ author: user._id })
      .populate("author", "name username avatarColor")
      .populate("comments.author", "name username avatarColor")
      .sort({ createdAt: -1 });

    res.json({ profile: user.toSafeObject(), posts });
  } catch (err) {
    res.status(500).json({ message: "Failed to load profile", error: err.message });
  }
});

// @route  POST /api/users/:id/follow
router.post("/:id/follow", auth, async (req, res) => {
  try {
    if (req.params.id === req.userId) {
      return res.status(400).json({ message: "You cannot follow yourself" });
    }
    const target = await User.findById(req.params.id);
    const me = await User.findById(req.userId);
    if (!target || !me) return res.status(404).json({ message: "User not found" });

    const alreadyFollowing = target.followers.some((f) => f.toString() === req.userId);
    if (alreadyFollowing) {
      target.followers.pull(req.userId);
      me.following.pull(target._id);
    } else {
      target.followers.push(req.userId);
      me.following.push(target._id);
    }
    await target.save();
    await me.save();

    res.json({
      following: !alreadyFollowing,
      followerCount: target.followers.length,
    });
  } catch (err) {
    res.status(500).json({ message: "Follow action failed", error: err.message });
  }
});

// @route  PUT /api/users/me
router.put("/me/update", auth, async (req, res) => {
  try {
    const { name, bio } = req.body;
    const user = await User.findById(req.userId);
    if (name) user.name = name;
    if (bio !== undefined) user.bio = bio.slice(0, 160);
    await user.save();
    res.json(user.toSafeObject());
  } catch (err) {
    res.status(500).json({ message: "Update failed", error: err.message });
  }
});

module.exports = router;
