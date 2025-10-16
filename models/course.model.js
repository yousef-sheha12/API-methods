

const mongoose = require('mongoose');
require('dotenv').config();
mongoose.connect(process.env.MONGO_URL).then(()=>{
  console.log('mongodb connected');
});
const courseSchema = new mongoose.Schema({
  name:{
    type:String ,
    required:true ,
  },
  age:{
    type:Number ,
    required:true ,
  }
});
module.exports = mongoose.model('Test' , courseSchema,'user');