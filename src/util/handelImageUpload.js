import { success } from "zod";
import { upload } from "../config/cloudinaryConfig.js"

const handeImageUpload = async(req, res, next)=>{
    const  uploadSingle = upload.single('image');

    uploadSingle(req, res, function(err){
        if(err){
            if(err.message === 'INVALID_FILE_TYPE'){
                return res.status(400).json({
                    success:false,
                    message: 'Invalid file type. Only JPG, PNG, and WebP are allowed.'
                })
            }
            return res.status(500).json({
              success: false,
              message: "Image upload failed.",
              error: err.message,
            });
        }
        next();
    })
}

export default handeImageUpload;