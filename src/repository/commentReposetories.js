import Tweet from "../schema/comment.js";

export const createCommmentDb = async ({ content, imageUrl }) => {
  try {
    const tweet = await Tweet.create({ content, imageUrl });
    return tweet;
  } catch (error) {
    throw error;
  }
};

export const getComments = async()=>{
    try{
        const tweets = await Tweet.find();
        return tweets;
    }
    catch(error){
        throw error;
    }
}

export const findbyId = async (tweetid)=>{
    try{
        const tweet = await Tweet.findById(tweetid);
        return tweet;
    }
    catch(error){
        throw error;
    }
}

export const deleteComment = async(tweetid)=>{
    try{
        const deleteResponse = await Tweet.findByIdAndDelete(tweetid);
        return deleteResponse;
    }
    catch(error){
        throw error;
    }
}