import { Filter } from "bad-words";
import { createCommmentDb } from "../repository/commentReposetories.js";


export const createTweetService = async ({ content, imageUrl }) => {
  const filter = new Filter();

  if (filter.isProfane(content)) {
    console.log(content);
    const cleanedcontent = filter.clean(content);
    // throw {
    //     message:"Tweet contains bocked words",
    //     status:400,
    // }
    const tweet = await createCommmentDb({ content: cleanedcontent , imageUrl});
    return tweet;
  }
  const tweet = await createCommmentDb({ content , imageUrl});
  return tweet;
};