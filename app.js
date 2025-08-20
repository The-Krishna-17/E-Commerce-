import express from "express";
import connectDB from "./db/index.js";
import productRouter from "./routes/productRouter.js"
import errorHandler from "./middleware/errorHandler.js";

const app = express()

app.use(express.json())

connectDB().then(() => {
  app.listen(3000, () =>
    console.log("Server running on http://localhost:3000")
  );
});

app.use("/api/products", productRouter)

app.use(errorHandler)