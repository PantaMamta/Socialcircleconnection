import express from "express";
import auth from "../middleware/auth.js";
import {
  createPost,
  getFeed,
  likePost,
  addComment
} from "../controllers/postController.js";

const router = express.Router();

router.get("/", getFeed);
router.post("/", auth, createPost);
router.put("/like/:id", auth, likePost);
router.post("/comment/:id", auth, addComment);

export default router;
