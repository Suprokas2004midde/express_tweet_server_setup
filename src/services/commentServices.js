import { Filter } from "bad-words";
import {
  createCommmentDb,
  findbyId,
  getComments,
  deleteComment,
} from "../repository/commentReposetories.js";

export const createCommentService = async ({ content, imageUrl }) => {
  const filter = new Filter();

  if (filter.isProfane(content)) {
    console.log(content);
    const cleanedcontent = filter.clean(content);
    // throw {
    //     message:"Tweet contains bocked words",
    //     status:400,
    // }
    const tweet = await createCommmentDb({ content: cleanedcontent, imageUrl });
    return tweet;
  }
  const tweet = await createCommmentDb({ content, imageUrl });
  return tweet;
};

export const getCommentService = async () => {
  const tweets = await getComments();
  return tweets;
};

export const getCommentbyId = async (id) => {
  const tweet = await findbyId(id);

  if (!tweet) {
    throw {
      message: "Tweet not found",
      status: 404,
    };
  }

  return tweet;
};

export const deleteCommentbyId = async (id) => {
  const tweet = await deleteComment(id);

  if (!tweet) {
    throw {
      message: "Tweet not found",
      status: 404,
    };
  }
  return tweet;
};