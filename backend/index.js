import express from "express"
import mongoose from "mongoose";
import "dotenv/config"
import cors from "cors"
import { connectToDB } from "./config/db.js"
import productRouter from "./routes/productRoutes.js"
// import registerRouter from "./routes/registerRoutes.js";
// import loginRouter from "./routes/loginRoutes.js";
import cartRouter from "./routes/cartRoutes.js";
import wishlistRouter from "./routes/wishlistRoutes.js";
import userRouter from "./routes/userRoutes.js";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./swagger.js";

const port = process.env.PORT;
const app = express();

await connectToDB();

const corsOption = {
    origin: process.env.FRONTEND_URL,
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}

app.use(cors(corsOption))
// app.use(express.json())
app.use(express.json()); // for JSON body (like raw)
app.use(express.urlencoded({ extended: true })); // for form-data
app.use('/api-docs',swaggerUi.serve,swaggerUi.setup(swaggerSpec))


app.use("/products", productRouter)
// app.use("/register",registerRouter)
// app.use("/login",loginRouter)
app.use("/cart",cartRouter)
app.use("/wishlist",wishlistRouter)
app.use("/user",userRouter)

app.listen(port, () => {
    console.log("server has started at port " + port)
}) 