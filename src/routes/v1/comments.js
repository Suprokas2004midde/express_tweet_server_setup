import express from 'express';

//create new express route
const router = express.Router();

router.get('/',(req,res)=>{
    return res.json({
        message: "Welcome to comment router version 1."
    })
})

router.get('/:id', (req,res)=>{
    return res.json({
        message: `welcome to comment router of version 1 with id ${req.params.id}`   
    })
})

export default router;
//This route will server the request if the path is localhost:5000/tweets