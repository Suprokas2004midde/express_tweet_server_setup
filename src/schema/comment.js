import mongoose from 'mongoose';


const tweetSchema = new mongoose.Schema({  //constructor for new schema object...
    content: {
        type: String,
        required: true,
        trim: true,  //remove whitespace from strating and ending of the value...
        maxLength: 60,
    }
});

const Tweet = mongoose.model("Tweet",tweetSchema); //Tweet collection... 

export default Tweet;

