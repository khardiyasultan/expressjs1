const express = require("express");

const app = express();



app.use("/contact",(req,res)=>{
  res.send("i am contact page");
})


app.use("/detail",(req,res)=>{
  res.send("i am your detail page");
})

app.use((req,res)=>{
  res.send("hello ji kese jhj ho app");
})
app.listen(3900,()=>{
  console.log("listing at port 3900")
})