const express = require("express");
const app = express()
const port = 8000;



const path = require("path");

const { v4: uuidv4 } = require('uuid');
 const methodOverride = require("method-override")

app.use(express.urlencoded({extented: true}))
app.use(methodOverride("_method"))


app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));

let posts = [             // we choose let becoz we want is edit post but in const we does do that
    {
        id : uuidv4(),
        username : "apna college",
        content :  "i love coding"
                                                                                   
    },

     {
        id : uuidv4(),
        username : "rahul kapoor",
        content :  "hardwork is key of sucess"

    },

     {
        id : uuidv4(),
        username : "harman",
        content :  "health life is prefect life"

    },
]
// show all post
app.get("/posts",(req, res)=>{
    res.render("index.ejs",{posts});               
})



// app.get("/posts/:id",(req,res)=>{
//     let {id} = req.params;
//     console.log(id);  
//     let post = posts.find((p)=> p.id === id );
//     if (post){
//         res.render("show.ejs",{post});
//     }
//     else{
//         res.send("post not found")
//     }
// })          







app.listen (port,()=> {
    console.log("listening to port : 8000")
})           
               


// form to create new post 
app.get("/posts/new",(req,res)=>{
    res.render("new.ejs");
})

app.post("/posts",(req,res)=>{
    let { username,content}= req.body;
    let id = uuidv4();  
    posts.push({ id ,username , content})
    res.redirect("/posts")
})


app.get("/posts/:id",(req,res)=>{
    let { id } = req.params;

    let post = posts.find((p)=> id===p.id)
   // console.log(post)
    res.render("show.ejs",{post})
})

app.get("/posts/:id/edit",(req,res)=>{
     let { id } = req.params;
    let post = posts.find((p)=> id===p.id);
    res.render("edit.ejs",{post});

})

app.patch("/posts/:id",(req,res)=>{
    let { id } = req.params;
    let newContent = req.body.content;
      let post = posts.find((p)=> id===p.id);
      post.content = newContent;
      console.log(post);
    res.redirect("/posts")
   // res.send("patch request working")
})



app.delete("/posts/:id",(req,res)=>{
     let { id } = req.params;
     posts = posts.filter((p)=> id !==p.id); 
     res.redirect("/posts")    
})    





