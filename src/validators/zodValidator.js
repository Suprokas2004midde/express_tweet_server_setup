export const validator = (schema)=>{
    //returns an async function always, acts as a MIDDLEWARE 
    return async (req,res,next) =>{
        try{
            // console.log(req.body);
            schema.parse(req.body); //syntax must be same MOST Important
            next(); //if parsing is successfully done then next() will execute..
        }
        catch(error){ //always take/receives the params of (error)...
            const crtlength = req.body.content.length;
            const errorMessage = `Max limit 50 reached. You sent ${crtlength} characters.`;
            return res.status(400).json({
              errors: errorMessage,
              success: false,
              message: "validation failed",
            });
        }
    }
}