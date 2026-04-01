import dotenv from 'dotenv';

dotenv.config(); //loads ENVIRONMENT VARIABLES from .env file to process.env.....

export const PORT = process.env.PORT || 5000;

export const MONGO_URL = process.env.MONGO_URL;