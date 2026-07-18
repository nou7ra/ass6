import { Op } from "sequelize";
import commentModel from "../../src/models/comment.model.js";
import userModel from "../../src/models/user.model.js";
import postModel from "../../src/models/post.model.js";

export const createComments = async (req, res) => {
  try {
    const { comments } = req.body;
    await commentModel.bulkCreate(comments);
    return res.status(201).json({ message: "comments created." });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// PATCH  comments
export const updateComment = async (req, res) => {
  try {
    const { commentId } = req.params;
    const { userId, content } = req.body;
    const comment = await commentModel.findByPk(commentId);
    if (!comment) return res.status(404).json({ message: "comment not found." });
    if (comment.userId !== userId) {
      return res.status(403).json({ message: "You are not authorized to update this comment." });
    }
    comment.content = content;
    await comment.save();
    return res.status(200).json({ message: "Comment updated." });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const findOrCreateComment = async (req, res) => {
  try {
    const { postId, userId, content } = req.body;
    const [comment, created] = await commentModel.findOrCreate({
      where: { postId, userId, content },
      defaults: { postId, userId, content },
    });
    return res.status(200).json({ comment, created });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// GET comments
export const searchComments = async (req, res) => {
  try {
    const { word } = req.query;
    const { count, rows } = await commentModel.findAndCountAll({
      where: { content: { [Op.like]: `%${word}% `} },
    });
    if (count === 0) return res.status(404).json({ message: "no comments found." });
    return res.status(200).json({ count, comments: rows });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const newestComments = async (req, res) => {
  try {
    const { postId } = req.params;
    const comments = await commentModel.findAll({
      where: { postId },
      order: [["createdAt", "DESC"]],
      limit: 3,
      attributes: ["id", "content", "createdAt"],
    });
    return res.status(200).json(comments);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getCommentDetails = async (req, res) => {
  try {
    const comment = await commentModel.findByPk(req.params.id, {
      include: [
        { model: userModel, as: "user", attributes: ["id", "name", "email"] },
        { model: postModel, as: "post", attributes: ["id", "title", "content"] },
      ],
    });
    if (!comment) return res.status(404).json({ message: "no comment found" });
    return res.status(200).json(comment);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};