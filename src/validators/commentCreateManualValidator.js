export const createManualValidator = (req,res,next)=>{
    if(!req.body || !req.body.content){ // to use req.body must declear app.use(express.json()) in index.mjs
        return res.status(400).json({
            error: "content required !",
        })
    }

    if(req.body.content.length > 50){
        return res.status(400).json({
            error: "length of the comment must be less than 50 character !",
        })
    }

    next(); //it passes to the next handler on the calling side means in comment.js (both version) '.post'
}