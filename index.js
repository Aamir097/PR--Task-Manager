const express=require('express');

const port=8081;

const app=express();

app.set('view engine','ejs');

app.use(express.urlencoded({extended: true}));
app.use(express.static('public'));

app.get('/',(req,res)=>{
    return res.render('./home2');
})

app.listen(port,(err)=>{
    if(!err){
         console.log("Server start on port"+port);
    console.log("http://127.0.0.1:"+port);
    }
   
})
