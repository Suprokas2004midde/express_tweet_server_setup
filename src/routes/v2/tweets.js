import express from 'express';
import { tweetcontroller, tweetcontrollerId } from '../../controllers/tweetscontroller.js';
//create new express route
const router = express.Router();

router.get('/', tweetcontroller);

router.get('/:id', tweetcontrollerId);

export default router;
//This route will server the request if the path is localhost:5000/tweets