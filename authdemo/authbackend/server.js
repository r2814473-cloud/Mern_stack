const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const connect_db = require("./config/db");

const auth_routes = require("./routes/auth_routes");
const ai_routes = require("./routes/ai.routes");


dotenv.config();


const app = express();

app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth",auth_routes);
app.use("/api/ai",ai_routes);

connect_db();


app.get("/" , (req,res) => {
    res.status(200).json({
        message : "Auth API is Running"
    })
});


const PORT = process.env.PORT || 5000;
app.listen(PORT , () => {
    console.log(`Server is running on port ${PORT}`);
});