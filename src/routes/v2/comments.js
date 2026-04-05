import express from 'express';
import {
  commentgetId,
  commentget,
  createcomment,
  commentdelete,
} from "../../controllers/commentscontroller.js"; 
// import { createManualValidator } from '../../validators/commentCreateManualValidator.js';

import { validator } from '../../validators/zodValidator.js';
import { commentZodSchema } from '../../validators/commentzodSchema.js';
import handeImageUpload from '../../util/handelImageUpload.js';
import { getTweetbyIdvaidator } from '../../validators/commentCreateManualValidator.js';


//create new express route
const router = express.Router();

router.get('/', commentget); 
// there are no parentheses () after commentctrl. Means you are not calling the function — you are passing the function itself as a reference (a callback) to router.get().
// If you wrote router.get('/', commentctrl()) with parentheses, that would call it immediately (and fail, because req and res would be undefined).

router.get("/:id", getTweetbyIdvaidator, commentgetId);

router.post('/',handeImageUpload , validator(commentZodSchema), createcomment); // 'image' is the key name the client must use when sending the form data

router.delete('/:id', getTweetbyIdvaidator, commentdelete);

export default router;
//This route will server the request if the path is localhost:5000/comments