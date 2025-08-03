import mongoose from "mongoose";
import { DB_NAME } from "./constant";

import express from "express";
const app = express();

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
