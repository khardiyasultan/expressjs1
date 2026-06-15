const express = require("express");
const app = express();

const BookStore = [
  {
    id:1,name:"harrypoter",authore:"ghjff"
  },
  {id:2,name:"Friends",authore:"jjgggcbf"},
  {
    id:3,name:"books",authore:"ramu-kaka"
  }
]


app.get("/book",(req,res)=>{
  res.send(BookStore);
})







app.get("/book/:id",(req,res)=>{
 
  const id = parseInt(req.params.id);
  const detail = BookStore.find(info=> info.id==id );
  console.log(detail);
  res.send("ye lona ji ")
})









app.listen(3500,(res,req)=>{
  console.log("Listing at port -> 3500")
})