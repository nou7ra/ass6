import { Sequelize, DataTypes, Model } from "sequelize";
import { sequelize } from "../DB/connectionDB.js";
import userModel from "./user.model.js";
import postModel from "./post.model.js";

class commentModel extends Model {}

commentModel.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    postId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: postModel,
        key: "id",
      },
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: userModel,
        key: "id",
      },
    },
  },
  {
    sequelize,
    modelName: "comment",
    timestamps: true,
  }
);

export default commentModel;