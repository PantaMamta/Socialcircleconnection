import Post from "../models/Post.js";

export const createPost = async (req, res) => {
  const { caption, imageUrl } = req.body;

  if (!imageUrl)
    return res.status(400).json({ msg: "Image URL required" });

  const post = await Post.create({
    user: req.userId,
    caption,
    imageUrl
  });

  res.json(post);
};

export const getFeed = async (req, res) => {
  const posts = await Post.find()
    .populate("user", "name avatar")
    .sort({ createdAt: -1 });

  res.json(posts);
};
