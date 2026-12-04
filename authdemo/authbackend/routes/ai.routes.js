const express =require("express");

const router = express.Router();
const {ask_ai}=require("../controlller/ai.controller");
const auth_middleware=require("../middleware/auth.middleware");
const ai_rate_limitter=require("../middleware/rate_limit.middleware");

router.post("/ask",auth_middleware,ai_rate_limitter,ask_ai);

module.exports=router;










