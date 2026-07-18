import { Sequelize } from "sequelize";
import postModel from "../../src/models/post.model.js";
import userModel from "../../src/models/user.model.js";
import commentModel from "../../src/models/comment.model.js";

export const createPost = async (req, res) => {
  try {
    const { title, content, userId } = req.body;
    const post = new postModel({ title, content, userId });
    await post.save();
    return res.status(201).json({ message: "Post created successfully." });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// DELETE post
export const deletePost = async (req, res) => {
  try {
    const { postId } = req.params;
    const { userId } = req.body;
    const post = await postModel.findByPk(postId);
    if (!post) return res.status(404).json({ message: "Post not found." });
    if (post.userId !== userId) {
      return res.status(403).json({ message: "You are not authorized to delete this post." });
    }
    await post.destroy();
    return res.status(200).json({ message: "Post deleted." });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getPostsDetails = async (req, res) => {
  try {
    const posts = await postModel.findAll({
      attributes: ["id", "title"],
      include: [
        { model: userModel, as: "user", attributes: ["id", "name"] },
        { model: commentModel, as: "comments", attributes: ["id", "content"] },
      ],
    });
    return res.status(200).json(posts);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getPostsCommentCount = async (req, res) => {
  try {
    const posts = await postModel.findAll({
      attributes: [
        "id",
        "title",
        [Sequelize.fn("COUNT", Sequelize.col("comments.id")), "commentCount"],
      ],
      include: [{ model: commentModel, as: "comments", attributes: [] }],
      group: ["post.id"],
    });
    return res.status(200).json(posts);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};