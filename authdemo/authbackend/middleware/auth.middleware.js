const jwt = require("jsonwebtoken");

const auth_middleware =(req,res,next)=>{
  try{
    const token =req.cookies.token;
    console.log("Token from cookies:", token); // Debugging line to check the token value
    if(!token)
    {
        return res.status(401).json({
            message:"Access denied, please login first"
        });
    }
    const decoded = jwt.verify(token,process.env.JWT_SECRET);
    req.user=decoded;
    next();
  }
   catch(error)
   {
    console.log("Authentication Error:",error.message);
    return res.status(401).json(
        {
            message:"Invalid or expired token"
        }
    )
   };
}

module.exports = auth_middleware;
