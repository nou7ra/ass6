import { Sequelize, DataTypes } from "sequelize";
import { sequelize } from "../DB/connectionDB.js";
const userModel = sequelize.define(
  "user",
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true , primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false ,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },
    password: { type: DataTypes.STRING, allowNull: false ,
        validate:{
            min: 6
        }
    },
    role: {
      type: DataTypes.ENUM,
      values: ["user", "admin"],
      allowNull: false,
    },
  },
  {
    timestamps: true,
    hooks:{
        beforeCreate: (user)=>{
            if(user.name.length <=2 ){
                throw new Error ("name must be greater than 2 characters")
            }
        }
    }
  },
);
export default userModel;
