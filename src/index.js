// require("dotenv").config({ path: "./env" });
// import { DB_NAME } from "./constant.js";
// import mongoose from "mongoose";

import dotenv from "dotenv";

dotenv.config({ path: "./env" });

import express from "express";
import connectDB from "./db/index.js";

const app = express();

connectDB()
  .then(() => {
    app.listen(process.env.PORT || 8000, () => {
      console.log(`Server is running at port : ${process.env.PORT}`);
    });
  })
  .catch((error) => {
    console.log("MONGODB Connection Failed~~:", error);
  });

//IIFE
/*(async () => {
  try {
    await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`);
    app.on((error) => {
      console.log("ERR: ", error);
      throw error;
    });

    app.listen(process.env.PORT, () => {
      console.log(`Port is listening on ${process.env.PORT}`);
    });
  } catch (err) {
    console.log(err);
    throw err;
  }
})();
*/
