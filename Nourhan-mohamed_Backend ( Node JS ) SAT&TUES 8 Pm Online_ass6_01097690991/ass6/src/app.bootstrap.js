import { connection, SyncDB} from "./DB/connectionDB.js";
import express from "express";
//import userModel from "./models/user.model.js";
import userRouter from "../modules/users/user.controller.js";
import postRouter from "../modules/posts/post.controller.js";
import commentRouter from "../modules/comments/comment.controller.js";
import "./models/association.js"
postRouter
const app = express();
const port = 3000;
const bootstrap = async () => {
  app.use(express.json());
  await connection();
  await SyncDB()

  app.use("/users",userRouter)
  app.use("/posts" , postRouter)
  app.use("/comments" , commentRouter)
  app.get("/", (req, res, next) => {
    return res.status(200).json({ message: "welcome to my blog........." });
  });

  app.use("{/*demo}", (req, res, next) => {
    return res.status(404).json({
      message: `URL: ${req.originalUrl} With Method: ${req.method} not found`,
    });
  });

  app.listen(port, () => {
    console.log(`server is running on port ${port}`);
  });
};
export default bootstrap;
