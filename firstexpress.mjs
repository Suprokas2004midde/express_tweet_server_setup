import express from 'express';
import path from 'path';
const app = express();
const port = 5000;

const viewspath = path.join(import.meta.dirname,'views');

app.set('view engine', "ejs");
app.set("views",viewspath);

app.get('/',(req,res)=>{
    console.log(import.meta.dirname);
    // res.send("Hello you are in home screen");
    res.render("home");
})

app.get("/cart", (req, res) => {
  console.log("receiving get request");
//   res.send("Hello you are in cart page");
    res.json({
      message: "OK",
      page: "cart",
      requesttype: "GET",
    });
});

app.post('/',(req,res)=>{
    console.log("receiving the post request");
    // res.send("Hello you are in  home screen");
    res.json({
      message: "OK",
      page: "home",
      requesttype: "POST",
    });
})

app.post("/cart", (req, res) => {
  console.log("receiving the post request");
//   res.send("Hello you are in  cart page");
    res.json({
      message: "OK",
      page: "cart",
      requesttype: "POST",
    });
});

app.listen(port,()=>{
    console.log(`Server started ${port}`);
})