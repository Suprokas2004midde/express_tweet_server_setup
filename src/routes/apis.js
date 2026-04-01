import express from 'express';
import v1routs from './v1/v1routs.js';
import v2routs from './v2/v2routs.js';

const router = express.Router();


router.use('/v1', v1routs); //if the route is /api/v1 then v1routes will handel it...
router.use('/v2', v2routs); //if the route is /api/v2 then v2routes will handel it...


export default router;