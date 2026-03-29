const mongoose=require("mongoose");
const Chat = require("./models/chat");

main()
.then(()=>{
    console.log("connection successful");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/chatogram');
};

Chat.insertMany([{
    from:"muskan",
    to:"priya",
    msg:"meet me soon!",
    created_at:new Date()
}]);
Chat.insertMany(allChats);

