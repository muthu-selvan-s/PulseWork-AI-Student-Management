import {rateLimit} from "express-rate-limit";

const aiRateLimiter=rateLimit({
    windowMs:1*60*1000, //1 minute
    limit:5, //Allow only 5 requests 
    standardHeaders:true, //return rate limit info in the `RateLimit-*` headers
    legacyHeaders:false, //disable the `X-RateLimit-*` headers
    message:{
        success:false,
        message:"Too many AI requests. please try again later."
    }
});
export default aiRateLimiter;