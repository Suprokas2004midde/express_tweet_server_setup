import express from "express";
import path from "path";
import { PORT } from "./config/serverConfig.js";
import apirouter from './routes/apis.js';
import connectDB from './config/dBConfig.js'

//if we are using nodemon for auto-restarting the server from

const app = express();

const viewspath = path.join(import.meta.dirname, "views"); 
//import.meta.dirname will print the path of index.js -> E:\node js\expressTutorial\src 
//path.join will merge the path name as E:\node js\expressTutorial\src\views...

app.set("view engine", "ejs");
app.set("views", viewspath);

app.use(express.json()); //this makes req.body available (parses JSON request bodies), Without this 'req.body' will be undefined
app.use('/api', apirouter); //if any url is starts with /tweets url then tweetrouter will handel this situation ... 


app.get("/", (req, res) => {
  // console.log(import.meta.dirname);
  res.render("home", { name: "Suprokas Midde" });
    console.log({
    name: "suprokas",
    age: "14",
  });
});

app.all('{*path}',(req,res)=>{
   return res.status(404).json({
    message: "not found",
   })
})


app.listen(PORT, () => {
  console.log(`your server started successfully at port ${PORT}`);
  connectDB();
});
