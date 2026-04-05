import {v2 as cloudinary} from 'cloudinary'
import { CloudinaryStorage } from "multer-storage-cloudinary";
import { CLD_API_KEY, CLD_API_SECRET, CLOUD_NAME } from './serverConfig.js';
import multer from 'multer';
import path from 'path';



// Configure coudinary credentials....
cloudinary.config({
    cloud_name: CLOUD_NAME,
    api_key: CLD_API_KEY,
    api_secret: CLD_API_SECRET,
})

// Setup Storage Engine
// This tells multer-storage-cloudinary how and where to store uploaded files.

const cldStorage = new CloudinaryStorage({
  cloudinary: cloudinary,                           
  params: async(req, file)=>{ // This file is provided by the multer object...and this async file is also returnes an object 
    // Extract the extension of  the file
    const  ext = path.extname(file.originalname);
    // Extract the basename of the file 
    const basename = path.basename(file.originalname, ext);

    // Creating custom names
    const customname = `${basename}-${Date.now()}`;

    let fileFormat = ext.substring(1).toLowerCase();

    return {
      folder: 'tweet_images',
      format: fileFormat,
      public_id: customname,
    }
  }
});

//Handling file type error (File Filtering)
const fileFilter = (req,file,cb)=>{
  const allowedfiletypes = ['image/jpg','image/png','image/webp','image/jpeg'];

  if(allowedfiletypes.includes(file.mimetype)){
    cb(null,true);
  }
  else{
    cb(new Error('INVALID_FILE_TYPE'),false);
  }

}

export const upload = multer ({
  storage: cldStorage,
  fileFilter: fileFilter,
});