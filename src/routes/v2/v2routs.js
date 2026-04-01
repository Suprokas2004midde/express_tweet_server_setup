import express from "express";
import tweetroute from "./tweets.js";
import commentsroute from "./comments.js";

const router = express.Router();

router.use("/tweets", tweetroute); //if the route is /api/v1/tweets then tweetroute will handel it...
router.use("/comments", commentsroute); //if the route is /api/v1/comments then commentroute will handel it...

export default router;
