const express=require("express");
const app=express();
const port=8080;
const path=require("path");
const mongoose=require("mongoose");
const Chat = require("./models/chat");
const methodOverride=require("method-override");

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"))

app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");
app.use(express.static(path.join(__dirname,"public")))

main()
.then(()=>{
    console.log("connection successful");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/chatogram');};

// for home page
app.get("/home",(req,res)=>{
    res.render("home.ejs");
});

// for opening chat page
app.get("/chats",async(req,res)=>{
    let chats=await Chat.find();
    res.render("chat.ejs",{chats});
});

// for editing message
app.get("/edit/:id",async(req,res)=>{
    let {id}=req.params;
    let find=await Chat.findById(id);
    res.render("edit.ejs",{find});
});

// updating chats
app.put("/submit/:id",async(req,res)=>{
    let {id}=req.params;
    await Chat.findByIdAndUpdate(id, {
        msg: req.body.message
    });
    res.redirect("/chats")
});

// deleting chats
app.delete("/delete/:id",async(req,res)=>{
    let {id}=req.params;
    await Chat.findByIdAndDelete(id);
    res.redirect("/chats");
});

// addnew chats
app.get("/addnewchat",(req,res)=>{
    res.render("newchat.ejs");
});

app.post("/newchat", async (req, res) => {
    let { from, to, msg } = req.body;

    let newChat = new Chat({
        from,
        to,
        msg,
        created_at: new Date()
    });

    await newChat.save();
    res.redirect("/chats");
});



app.listen(port,(req,res)=>{
    console.log(`app is listening to the port:${port}`)
});