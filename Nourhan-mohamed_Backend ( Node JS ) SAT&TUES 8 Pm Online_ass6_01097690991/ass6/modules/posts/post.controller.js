import { Router } from "express";
import * as postService from "./post.service.js";

const postRouter = Router();

postRouter.post("/", postService.createPost);
postRouter.delete("/:postId", postService.deletePost);
postRouter.get("/details", postService.getPostsDetails);
postRouter.get("/comment-count", postService.getPostsCommentCount);

export default postRouter;