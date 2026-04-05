import mongoose from "mongoose";
import { success } from "zod";

export const createManualValidator = (req,res,next)=>{
    if(!req.body || !req.body.content){ // to use req.body must declear app.use(express.json()) in index.mjs
        return res.status(400).json({
            error: "content required !",
        })
    }

    if(req.body.content.length > 50){
        return res.status(400).json({
            error: "length of the comment must be less than 50 character !",
        })
    }

    next(); //it passes to the next handler on the calling side means in comment.js (both version) '.post'
}

export const getTweetbyIdvaidator = (req,res,next)=>{
    const isvalid = mongoose.Types.ObjectId.isValid(req.params.id);

    if(!isvalid){
        return res.status(400).json({
            message: "Invalid tweet id",
            success:false,
        })
    }
    next();
}