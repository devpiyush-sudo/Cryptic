const express = require("express");
const { chats } = require("./data/data");

const app = express()

app.get('/',(req,res) => {
  res.send("API is running");
}); //made my first api.

app.get('/api/chat',(req,res)=>{
    res.send(chats);
});//Exporting chats from dummy data.

app.get('/api/chat/:id',(req,res) => {
    console.log(req.params.id);
});//geting specific data by using id.
 

app.listen(7000,console.log("Server started on port 7000"));