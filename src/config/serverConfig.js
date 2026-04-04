import dotenv from 'dotenv';

dotenv.config(); //loads ENVIRONMENT VARIABLES from .env file to process.env.....

export const PORT = process.env.PORT || 5000;

export const MONGO_URL = process.env.MONGO_URL;

export const CLOUD_NAME = process.env.CLOUDINARY_CLOUD_NAME;

export const CLD_API_KEY = process.env.CLOUDINARY_API_KEY;

export const CLD_API_SECRET = process.env.CLOUDINARY_API_SECRET;