import { Sequelize } from "sequelize";

 export const sequelize = new Sequelize("ass6", "root", "root", {
  host: "localhost",
  dialect: "mysql",
});

export const connection = async () => {
  try {
    await sequelize.authenticate();
    console.log("Connection has been established successfully.");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
};

export const SyncDB = async () => {
  try {
    await sequelize.sync({alter: true , force: true});
    console.log("SyncDB has been established successfully.");
  } catch (error) {
    console.error(" Sync Unable to connect to the database:", error);
  }
};