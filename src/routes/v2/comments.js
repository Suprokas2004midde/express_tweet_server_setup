import express from 'express';
import { commentctrl,commentctrlid, createcomment } from '../../controllers/commentscontroller.js'; 
// import { createManualValidator } from '../../validators/commentCreateManualValidator.js';

import { validator } from '../../validators/zodValidator.js';
import { commentZodSchema } from '../../validators/commentzodSchema.js';
import handeImageUpload from '../../services/handelImageUpload.js';


//create new express route
const router = express.Router();

router.get('/',commentctrl); 
// there are no parentheses () after commentctrl. Means you are not calling the function — you are passing the function itself as a reference (a callback) to router.get().
// If you wrote router.get('/', commentctrl()) with parentheses, that would call it immediately (and fail, because req and res would be undefined).

router.get('/:id', commentctrlid);

router.post('/', handeImageUpload , validator(commentZodSchema), createcomment) // 'image' is the key name the client must use when sending the form data

export default router;
//This route will server the request if the path is localhost:5000/comments