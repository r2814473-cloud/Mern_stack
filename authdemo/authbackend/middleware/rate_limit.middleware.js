const rate_limit =require("express-rate-limit");

const ai_rate_limitter=rate_limit({
   windowMs: 60*1000, // 1 minute
   limit: 1, // limit each IP to 1 request per windowMs
   keyGenerator: (req) => {
    //console.log(req.ip);
    return req.ip; // Use the IP address of the request as the key
  },
  handler: (req, res) => {
    //console.log("Rate limit exceeded for IP:", req.ip);
    return res.status(429).json({
      message: "Too many requests from this IP, please try again after a minute.",
    });
  }
})

module.exports=ai_rate_limitter;