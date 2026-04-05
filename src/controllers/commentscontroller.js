
import { length, success } from "zod";
import {
  createCommentService,
  deleteCommentbyId,
  getCommentService,
  getCommentbyId,
} from "../services/commentServices.js";


export const commentget = async(req,res)=>{
    try{
      const response = await getCommentService();
      return res.status(200).json({
        success:true,
        data: response,
        message: "Comments fetched successfully",
      })
    }
    catch(error){
      console.log(error);
      return res.status(500).json({
        message:"Interna server error",
        success:false,
      })
    }
}

export const commentdelete = async(req, res)=>{
  try{
    const response = await deleteCommentbyId(req.params.id);
    return res.status(200).json({
      success:true,
      data:response,
      message: "Comment Deleted Successfully",
    })
  }
  catch(error){
    if(error.status){
      return res.status(error.status).json({
        message:error.message,
        success: false,
      })
    }
    return res.status(500).json({
      message: "Internal Server Error",
      success: false,
    })
  }
}

export const commentgetId = async (req,res)=>{
    try{
      const response = await getCommentbyId(req.params.id);
      return res.status(200).json({
        success:true,
        data: response,
        message: "Comments fetched successfully",
      })
    }
    catch(error){
      if (error.status) {
        return res.status(error.status).json({
          message: error.message,
          success: false,
        });
      }
      return res.status(500).json({
        message: "Internal server error",
        success: false,
      }); 
    }
  }
export const createcomment = async(req,res)=>{
  // console.log("Params:", req.params);
    try{
      const uploadimgUrl = req.file ? req.file.path : null;
      const response = await createCommentService({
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
        message:"Internal server error",
        success:false,
      })
    }
}