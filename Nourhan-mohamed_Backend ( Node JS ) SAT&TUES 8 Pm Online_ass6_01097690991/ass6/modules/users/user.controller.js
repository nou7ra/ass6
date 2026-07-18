import { Router } from "express";
import * as userService from "./user.service.js";

const userRouter = Router();

userRouter.post("/signup", userService.signup);
userRouter.put("/:id", userService.createOrUpdateUser);
userRouter.get("/by-email", userService.getUserByEmail);
userRouter.get("/:id", userService.getUserById);

export default userRouter;