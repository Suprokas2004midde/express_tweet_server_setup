import express from 'express';
import { tweetcontrollerIdv1, tweetcontrollerv1 } from '../../controllers/tweetscontroller.js';

//create new express route
const router = express.Router();

router.get('/',tweetcontrollerv1)

router.get('/:id', tweetcontrollerIdv1)

export default router;
//This route will server the request if the path is localhost:5000/tweets