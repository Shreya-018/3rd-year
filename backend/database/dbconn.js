const mongoose=require('mongoose');

async function db(){

    try{
      const URL="mongodb+srv://tomer1580:tomer123@cluster0.8thnxca.mongodb.net/ITshoppingcart";
            await mongoose.connect(URL)
            console.log("Database connected")
    }
    catch(e){
      console.log("Database could not connet due to"+e)
    }
}
 module.exports=db;