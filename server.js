const express = require("express");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const productRoutes = require("./routes/productRoutes");
const cors= require("cors");
dotenv.config();

const app = express();


app.use(express.json());
app.use(cors());
connectDB();
const PORT=process.env.PORT;

app.use("/api/products", productRoutes);



app.listen(3000, () => {
  console.log("erver running on port ");
});