const express = require("express");
const app = express();
 
// app.use("/user",(req,res)=>{
//   res.send("hello ji kese ho app ")
// })

//parsing karni hoti
app.use(express.json());

app.get("/user",(req,res)=>{
  res.send("hello ji kese ho app ")
})

app.post("/user",(res,req)=>{
  //console.log("data saved succesfully ");
  console.log(res.body);
  req.send("your request has been accepeted")

})


// get post ,patch,put,delete
app.listen(2000,()=>{
  console.log("Listening at port 2000");
})