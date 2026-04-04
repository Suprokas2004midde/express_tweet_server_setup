
import { length } from "zod";
import { createTweetService } from "../services/tweetServices.js";
export const commentctrl = (req,res)=>{
    return res.json({
      message: "Welcome to comment router version 2.",
    });
}

export const commentctrlid = (req,res)=>{
    return res.json({
      message: `welcome to comment router version 2 with id ${req.params.id}`,
    });
}

export const createcomment = async(req,res)=>{
  console.log(req.file);
    try{
      const uploadimgUrl = req.file ? req.file.path : null;
      const response = await createTweetService({
        content: req.body.content,
        imageUrl: uploadimgUrl
      })
      return res.status(201).json({
        success:true,
        data: response,
        message: "Comment created Successfully",
      })
    }
    catch(error){
      console.log(error);
      if(error.status){
        return res.status(error.status).json({
          message: error.message,
          success:false,
        })
      }
      return res.status(500).json({
        message:"Interna server error",
        success:false,
      })
    }
}