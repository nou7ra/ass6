import { Router } from "express";
import * as commentService from "./comment.service.js";

const commentRouter = Router();

commentRouter.post("/", commentService.createComments);
commentRouter.post("/find-or-create", commentService.findOrCreateComment);
commentRouter.patch("/:commentId", commentService.updateComment);
commentRouter.get("/search", commentService.searchComments);
commentRouter.get("/newest/:postId", commentService.newestComments);
commentRouter.get("/details/:id", commentService.getCommentDetails);

export default commentRouter;