import mongoose from 'mongoose';
import { required } from 'zod/mini';


const tweetSchema = new mongoose.Schema({  //constructor for new schema object...
    content: {
        type: String,
        required: true,
        trim: true,  //remove whitespace from strating and ending of the value...
        maxLength: 60,
    },
    imageUrl: {
        type: String,
        required: false,
    }
},{ timestamps: true });

const Tweet = mongoose.model("Tweet",tweetSchema); //Tweet collection... 

export default Tweet;

